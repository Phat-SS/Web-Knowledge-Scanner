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
    if (rule.route !== new URL(u).pathname || rule.stateId !== x.state.stateId)
      return false;
    const matches = x.state.elements.filter((element) =>
      element.locators.some(
        (candidate) =>
          candidate.strategy === rule.strategy &&
          candidate.value === rule.value &&
          candidate.status === "VERIFIED",
      ),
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
  const candidate = e.locators.find(
    (l) =>
      l.strategy === r.strategy &&
      l.value === r.value &&
      l.status === "VERIFIED",
  );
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
        for (const link of x.links) {
          if (p.queue.some((i) => i.url === link) || p.done.includes(link))
            continue;
          if (p.queue.length >= d.maxPages) {
            p.issues.push("frontier_cap");
            break;
          }
          // Dynamic-state links are discovered at the depth of their source transition.
          if (depth + 1 <= d.maxDepth)
            p.queue.push({ url: link, depth: depth + 1 });
          else p.issues.push("frontier_cap");
        }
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
    for (const e of parent.state.elements) {
      const r = allowed(s, page, parent, e);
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
      if (g.attempts.includes(key)) continue;
      if (
        depth >= d.maxDepth ||
        g.actions >= d.maxActions ||
        run.ctx.pages().length >= d.maxTabs ||
        (r.action === "scroll" && g.scrolls >= d.maxScrolls) ||
        (pagination && g.pagination >= d.maxPaginationSteps)
      ) {
        p.issues.push("action_cap");
        g.edges.push({ ...edge, reason: "action_cap" });
        continue;
      }
      check();
      // Isolate siblings. Reconstruct this branch on a fresh owned tab and verify
      // every replay state. Late popups from another opener cannot match this tab.
      const branch = await run.ctx.newPage();
      const children = new Set<Page>();
      branch.on("popup", (child) => children.add(child));
      try {
        await visitProtected(branch, s, url);
        let x = await observe(branch);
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
        if (x.state.fingerprint !== parent.state.fingerprint)
          fail("POLICY_DENIED");
        const live = x.state.elements.find(
          (el) => el.elementId === e.elementId,
        );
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
        await perform(branch, x, live, r, s);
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
        return;
      } finally {
        for (const child of children) await child.close().catch(() => {});
        await branch.close().catch(() => {});
      }
    }
  }
  return async (x: Capture, item: Item) =>
    walk(run.page, x, item.url, [], item.depth);
}
