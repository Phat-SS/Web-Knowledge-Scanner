import { pino } from "pino";
import type { Page } from "playwright";
import { checkPage, visitProtected } from "./auth.js";
import type { BrowserRun } from "./browser.js";
import { capture, ready, type Capture } from "./capture.js";
import type { Settings } from "./config.js";
import { hash } from "./config.js";
import type { Config, Edge, ElementInfo } from "./contracts.js";
import { locate, type Root } from "./locate.js";
import { inspectNode } from "./extract.js";
import { clean, routeUrl } from "./policy.js";
import { fail, codeOf } from "./errors.js";
import type { Item, Progress } from "./discovery.js";
type Rule = Config["discovery"]["actionRules"][number];
export interface Exploration {
  edges: Edge[];
  attempts: string[];
  discoveredRoutes?: Record<string, string>;
  pending: string | null;
  actions: number;
  scrolls: number;
  pagination: number;
}
export const freshGraph = (): Exploration => ({
  edges: [],
  attempts: [],
  pending: null,
  actions: 0,
  scrolls: 0,
  pagination: 0,
});
export function elementRoot(page: Page, e: ElementInfo): Root {
  let root: Root = page;
  for (const selector of e.scope.frameChain)
    root = locate(root, selector).contentFrame();
  for (const selector of e.scope.containerChain) root = locate(root, selector);
  return root;
}
function matchesRule(candidate: ElementInfo["locators"][number], rule: Rule) {
  return (
    candidate.status === "VERIFIED" &&
    candidate.strategy === rule.strategy &&
    (candidate.strategy === "role"
      ? candidate.exact === true && candidate.name === rule.value
      : candidate.value === rule.value)
  );
}
function allowed(s: Settings, page: Page, x: Capture, e: ElementInfo) {
  const c = s.config,
    u = routeUrl(c, page.url());
  if (
    !u ||
    !c.discovery.exploreActions ||
    !e.visible ||
    !e.enabled ||
    e.attributes.type === "file"
  )
    return;
  return c.discovery.actionRules.find((rule) => {
    if (
      rule.intent === "discover_route" &&
      (!c.discovery.followDiscoveredRoutes ||
        rule.action !== "click" ||
        !["menuitem", "link"].includes(e.role))
    )
      return false;
    if (rule.route !== new URL(u).pathname || rule.stateId !== x.state.stateId)
      return false;
    const matches = x.state.elements.filter((element) =>
      element.locators.some((candidate) => matchesRule(candidate, rule)),
    );
    return (
      matches.length === 1 &&
      matches[0].elementId === e.elementId &&
      e.preferredLocatorId !== null
    );
  });
}
async function perform(
  page: Page,
  x: Capture,
  e: ElementInfo,
  r: Rule,
  s: Settings,
) {
  await checkPage(page, s);
  if (allowed(s, page, x, e) !== r) fail("POLICY_DENIED");
  const candidate = e.locators.find((l) => matchesRule(l, r));
  if (!candidate) fail("POLICY_DENIED");
  const loc = locate(elementRoot(page, e), candidate);
  if ((await loc.count()) !== 1) fail("POLICY_DENIED");
  const handle = await loc.elementHandle();
  if (!handle) fail("POLICY_DENIED");
  try {
    const actual = await handle.evaluate(inspectNode);
    if (
      actual.role !== e.role ||
      (clean(actual.name) || actual.role) !== e.semanticName ||
      actual.tag !== e.attributes.tag
    )
      fail("POLICY_DENIED");
    if (r.action === "click") await handle.click();
    else if (r.action === "hover") await handle.hover();
    else if (r.action === "scroll")
      await handle.evaluate((n) =>
        n.scrollBy({ top: n.clientHeight, behavior: "instant" }),
      );
    else fail("POLICY_DENIED");
  } finally {
    await handle.dispose();
  }
}
export function explorer(
  run: BrowserRun,
  s: Settings,
  p: Progress,
  g: Exploration,
  signal: AbortSignal,
  checkpoint: () => void,
  runId = "local",
) {
  const log = pino(
    { level: s.config.output.logLevel, base: undefined },
    process.stderr,
  );
  const c = s.config,
    d = c.discovery,
    deadline = Date.now() + d.maxRunMs;
  const visited = new Set<string>();
  const check = () => {
    if (signal.aborted) fail("CANCELLED");
    if (Date.now() >= deadline) fail("LIMIT");
  };
  const observe = async (page: Page) => {
    check();
    await ready(page, c);
    await checkPage(page, s);
    const x = await capture(page, c);
    await checkPage(page, s);
    return x;
  };
  let rememberLink: ((url: string, depth: number) => void) | undefined;
  const add = (x: Capture, depth: number) => {
    if (!p.captures.some((a) => a.state.stateId === x.state.stateId)) {
      const states = p.captures.filter(
        (a) => a.state.pageId === x.state.pageId,
      );
      if (
        states.length >= d.maxStatesPerPage ||
        (!states.length &&
          new Set(p.captures.map((a) => a.state.pageId)).size >= d.maxPages)
      )
        fail("LIMIT");
      p.captures.push(x);
      p.issues.push(...x.issues);
      if (d.followDiscoveredRoutes)
        for (const link of x.links) rememberLink?.(link, depth + 1);
    }
  };
  type Step = { stateId: string; elementId: string; rule: Rule };
  async function walk(
    page: Page,
    parent: Capture,
    url: string,
    replay: Step[],
    depth: number,
  ) {
    check();
    if (visited.has(parent.state.stateId)) return;
    visited.add(parent.state.stateId);
    let restoreSource = false;
    const entries = parent.state.elements.map((e) => ({
      e,
      r: allowed(s, page, parent, e),
    }));
    if (
      page === run.page &&
      d.exploreActions &&
      d.followDiscoveredRoutes &&
      !entries.some(({ r }) => r?.intent === "discover_route") &&
      d.actionRules.some(
        (rule) =>
          rule.intent === "discover_route" &&
          rule.route === new URL(url).pathname,
      )
    ) {
      p.issues.push("menu_rules_unmatched");
    }
    for (const { e, r } of entries) {
      if (
        !r &&
        ![
          "button",
          "link",
          "tab",
          "combobox",
          "menuitem",
          "checkbox",
          "switch",
        ].includes(e.role)
      )
        continue;
      const edge: Edge = {
        fromStateId: parent.state.stateId,
        elementId: e.elementId,
        action: r?.action ?? "click",
        type: "unknown",
        toStateId: null,
        status: "blocked",
      };
      if (!r || !["click", "hover", "scroll"].includes(r.action)) {
        g.edges.push({ ...edge, reason: "action_not_approved" });
        continue;
      }
      const key = hash([edge, r]),
        pagination = parent.state.components.some(
          (a) => a.type === "pagination" && a.elementId === e.elementId,
        );
      if (g.attempts.includes(key)) {
        const destination = g.discoveredRoutes?.[key];
        if (destination) rememberLink?.(destination, depth + 1);
        continue;
      }
      const useSource =
        r.intent === "discover_route" && page === run.page && !replay.length;
      if (
        depth >= d.maxDepth ||
        g.actions >= d.maxActions ||
        (!useSource && run.ctx.pages().length >= d.maxTabs) ||
        (r.action === "scroll" && g.scrolls >= d.maxScrolls) ||
        (pagination && g.pagination >= d.maxPaginationSteps)
      ) {
        p.issues.push("action_cap");
        g.edges.push({ ...edge, reason: "action_cap" });
        continue;
      }
      check();
      // Navigation rules restore the source tab between siblings. Other actions
      // replay their verified state on an isolated tab.
      const branch = useSource ? page : await run.ctx.newPage();
      const children = new Set<Page>();
      const trackPopup = (child: Page) => {
        children.add(child);
      };
      branch.on("popup", trackPopup);
      try {
        let x = parent;
        if (!useSource || restoreSource) {
          await visitProtected(branch, s, url);
          x = await observe(branch);
          if (useSource) restoreSource = false;
        }
        for (const step of replay) {
          const source = x.state.elements.find(
            (el) => el.elementId === step.elementId,
          );
          if (
            !source ||
            x.state.stateId !== step.stateId ||
            allowed(s, branch, x, source) !== step.rule
          )
            fail("POLICY_DENIED");
          const replayPagination = x.state.components.some(
            (a) => a.type === "pagination" && a.elementId === source.elementId,
          );
          if (
            g.actions >= d.maxActions ||
            (replayPagination && g.pagination >= d.maxPaginationSteps) ||
            (step.rule.action === "scroll" && g.scrolls >= d.maxScrolls)
          )
            fail("LIMIT");
          check();
          g.actions++;
          if (replayPagination) g.pagination++;
          if (step.rule.action === "scroll") g.scrolls++;
          checkpoint();
          await perform(branch, x, source, step.rule, s);
          x = await observe(branch);
        }
        // A restored dashboard may settle into a different approved state.
        // Match the original control against a live, state-specific rule.
        const bindMenu = (snapshot: Capture) => {
          if (routeUrl(c, branch.url()) !== routeUrl(c, url)) return;
          const candidates = snapshot.state.elements.filter(
            (el) =>
              el.role === e.role &&
              el.semanticName === e.semanticName &&
              el.attributes.tag === e.attributes.tag &&
              el.locators.some((l) => matchesRule(l, r)),
          );
          if (candidates.length !== 1) return;
          const element = candidates[0];
          const rule = allowed(s, branch, snapshot, element);
          if (
            rule?.intent === r.intent &&
            rule.action === r.action &&
            rule.strategy === r.strategy &&
            rule.value === r.value
          )
            return { element, rule };
        };
        let live = x.state.elements.find((el) => el.elementId === e.elementId);
        let liveRule = r;
        if (useSource) {
          let match = bindMenu(x);
          if (!match) {
            x = await observe(branch);
            match = bindMenu(x);
          }
          if (!match) fail("POLICY_DENIED");
          live = match.element;
          liveRule = match.rule;
        } else if (x.state.fingerprint !== parent.state.fingerprint) {
          fail("POLICY_DENIED");
        }
        if (!live) fail("POLICY_DENIED");
        g.attempts.push(key);
        g.pending = key;
        g.actions++;
        if (pagination) g.pagination++;
        if (r.action === "scroll") g.scrolls++;
        checkpoint();
        const expectedPopup =
          e.attributes.target === "_blank" ||
          ["opens_new_tab", "open_popup", "open_new_tab"].includes(r.intent);
        const popup = expectedPopup
          ? branch
              .waitForEvent("popup", { timeout: c.browser.timeoutMs })
              .catch(() => null)
          : undefined;
        log.info({
          event: "action_intent",
          runId,
          tabId: run.tabs.entries.get(branch)?.id,
          stateId: x.state.stateId,
          actionId: key,
          result: "approved",
        });
        const sourceUrl = branch.url();
        if (useSource) restoreSource = true;
        await perform(branch, x, live, liveRule, s);
        if (r.intent === "discover_route") {
          await branch.waitForURL((u) => u.href !== sourceUrl, {
            timeout: c.browser.timeoutMs,
          });
          const destination = routeUrl(c, branch.url());
          if (!destination) {
            const target = new URL(branch.url());
            const login = new URL(c.auth.loginUrl);
            if (
              target.origin === login.origin &&
              target.pathname === login.pathname
            )
              fail("AUTH_REQUIRED");
            await visitProtected(branch, s, url);
            g.edges.push({ ...edge, reason: "menu_destination_out_of_scope" });
            p.issues.push("menu_destination_out_of_scope");
            g.pending = null;
            checkpoint();
            continue;
          }
          await checkPage(branch, s);
          if (destination === routeUrl(c, sourceUrl) || children.size)
            fail("POLICY_DENIED");
          (g.discoveredRoutes ??= {})[key] = destination;
          rememberLink?.(destination, depth + 1);
          // The queue owns the destination capture and its page budget.
          g.pending = null;
          checkpoint();
          continue;
        }
        if (popup && !(await popup)) fail("LIMIT");
        const target = await observe(branch);
        if (children.size) {
          for (const child of children) {
            if (
              (await child.opener()) !== branch ||
              run.ctx.pages().length > d.maxTabs
            ) {
              p.issues.push("popup_unresolved");
              continue;
            }
            await child.waitForURL((u) => !!routeUrl(c, u.href), {
              timeout: c.browser.timeoutMs,
            });
            const dest = await observe(child);
            add(dest, depth + 1);
            g.edges.push({
              ...edge,
              status: "observed",
              type: "opens_new_tab",
              toStateId: dest.state.stateId,
            });
            await walk(child, dest, child.url(), [], depth + 1);
          }
        } else {
          if (
            target.state.fingerprint === parent.state.fingerprint &&
            target.url === parent.url
          ) {
            p.issues.push("no_observed_change");
            g.edges.push({
              ...edge,
              status: "failed",
              reason: "no_observed_change",
            });
            g.pending = null;
            checkpoint();
            continue;
          }
          add(target, depth + 1);
          const visibleRole = (x: Capture, role: string) =>
            x.state.elements.filter((el) => el.role === role && el.visible)
              .length;
          const type =
            parent.url !== target.url
              ? "navigation"
              : visibleRole(target, "dialog") > visibleRole(parent, "dialog")
                ? target.state.components.some((c) => c.type === "drawer")
                  ? "opens_drawer"
                  : "opens_dialog"
                : visibleRole(target, "listbox") >
                    visibleRole(parent, "listbox")
                  ? "opens_dropdown"
                  : "state_change";
          g.edges.push({
            ...edge,
            status: "observed",
            type,
            toStateId: target.state.stateId,
          });
          await walk(
            branch,
            target,
            url,
            [
              ...replay,
              { stateId: x.state.stateId, elementId: e.elementId, rule: r },
            ],
            depth + 1,
          );
        }
        g.pending = null;
        checkpoint();
      } catch (err) {
        g.edges.push({ ...edge, status: "failed", reason: codeOf(err) });
        p.issues.push("branch_unresolved");
        checkpoint();
        if (codeOf(err) === "AUTH_REQUIRED" || codeOf(err) === "CANCELLED")
          throw err;
        if (useSource) {
          restoreSource = true;
          continue;
        }
        return;
      } finally {
        for (const child of children) await child.close().catch(() => {});
        branch.off("popup", trackPopup);
        if (!useSource) await branch.close().catch(() => {});
      }
    }
  }
  return async (
    x: Capture,
    item: Item,
    remember?: (url: string, depth: number) => void,
  ) => {
    rememberLink = remember;
    await walk(run.page, x, item.url, [], item.depth);
  };
}
