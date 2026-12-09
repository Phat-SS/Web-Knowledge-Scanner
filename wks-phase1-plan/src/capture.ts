import type { Page, Frame, ElementHandle } from "playwright";
import type {
  Config,
  State,
  Selector,
  ElementInfo,
  Candidate,
} from "./contracts.js";
import { hash } from "./config.js";
import { clean, routeUrl, publicRoute } from "./policy.js";
import { inspectNode, inventory, structuralFallback } from "./extract.js";
import { locate, type Root } from "./locate.js";
import { fail } from "./errors.js";
const stable = (s: unknown): s is string =>
  typeof s === "string" &&
  /^[a-zA-Z_][\w-]{0,70}$/.test(s) &&
  !/[a-f\d]{8,}|\d{4,}/i.test(s);
const ariaRoles = new Set([
  "alert",
  "alertdialog",
  "application",
  "article",
  "banner",
  "blockquote",
  "button",
  "caption",
  "cell",
  "checkbox",
  "code",
  "columnheader",
  "combobox",
  "complementary",
  "contentinfo",
  "definition",
  "deletion",
  "dialog",
  "directory",
  "document",
  "emphasis",
  "feed",
  "figure",
  "form",
  "generic",
  "grid",
  "gridcell",
  "group",
  "heading",
  "img",
  "insertion",
  "link",
  "list",
  "listbox",
  "listitem",
  "log",
  "main",
  "marquee",
  "math",
  "meter",
  "menu",
  "menubar",
  "menuitem",
  "menuitemcheckbox",
  "menuitemradio",
  "navigation",
  "none",
  "note",
  "option",
  "paragraph",
  "presentation",
  "progressbar",
  "radio",
  "radiogroup",
  "region",
  "row",
  "rowgroup",
  "rowheader",
  "scrollbar",
  "search",
  "searchbox",
  "separator",
  "slider",
  "spinbutton",
  "status",
  "strong",
  "subscript",
  "superscript",
  "switch",
  "tab",
  "table",
  "tablist",
  "tabpanel",
  "term",
  "textbox",
  "time",
  "timer",
  "toolbar",
  "tooltip",
  "tree",
  "treegrid",
  "treeitem",
]);
export async function verify(
  root: Root,
  selector: Selector,
  handle: ElementHandle,
): Promise<Candidate> {
  const base = { ...selector, id: hash(selector) };
  try {
    const loc = locate(root, selector),
      count = await loc.count();
    const identityMatch =
      count === 1 && (await loc.evaluate((node, h) => node === h, handle));
    return {
      ...base,
      count,
      identityMatch,
      status: identityMatch
        ? "VERIFIED"
        : count > 1
          ? "AMBIGUOUS"
          : "UNVERIFIED",
    };
  } catch {
    return {
      ...base,
      status: "UNVERIFIED",
      count: null,
      identityMatch: false,
      reason: "detached_or_unsupported",
    };
  }
}
async function frameScope(frame: Frame, c: Config): Promise<Selector[] | null> {
  const parent = frame.parentFrame();
  if (!parent) return [];
  if (!routeUrl(c, frame.url()) || !routeUrl(c, parent.url())) return null;
  const ancestry = await frameScope(parent, c);
  if (!ancestry) return null;
  const el = await frame.frameElement();
  try {
    for (const key of ["data-testid", "id", "title"]) {
      const v = await el.getAttribute(key);
      if (!v || !clean(v) || !stable(v)) continue;
      const sel: Selector =
        key === "data-testid"
          ? { strategy: "testId", value: v }
          : { strategy: "css", value: "iframe[" + key + '="' + v + '"]' };
      if ((await verify(parent, sel, el)).identityMatch)
        return [...ancestry, sel];
    }
    return null;
  } finally {
    await el.dispose();
  }
}
export async function ready(page: Page, c: Config) {
  await locate(page, c.browser.readinessMarker).waitFor({ state: "visible" });
  await page.waitForFunction(
    ({ settle, inventory }) => {
      const w = window as Window & {
        __wksStable?: { key: string; since: number };
      };
      const key = Array.from(document.querySelectorAll(inventory), (n) =>
        [
          n.localName,
          n.getAttribute("role"),
          n.getAttribute("aria-expanded"),
          n.getAttribute("aria-selected"),
          n.getClientRects().length,
        ].join(":"),
      ).join("|");
      if (w.__wksStable?.key !== key) {
        w.__wksStable = { key, since: performance.now() };
        return false;
      }
      return (
        performance.now() - w.__wksStable.since >= settle &&
        !document.querySelector("[aria-busy=true], .ant-spin-spinning")
      );
    },
    { settle: c.discovery.settleMs, inventory },
    { timeout: c.browser.timeoutMs, polling: "raf" },
  );
}
export async function capture(page: Page, c: Config) {
  const started = performance.now();
  const sensitive = [
    process.env[c.auth.emailEnv],
    process.env[c.auth.passwordEnv],
  ].filter((v): v is string => !!v);
  const sanitize = (value: string | null | undefined) =>
    sensitive.some((secret) => value?.includes(secret)) ? "" : clean(value);
  const raw = routeUrl(c, page.url());
  if (!raw) fail("POLICY_DENIED");
  const url = publicRoute(c, raw),
    pageId = "p-" + hash(url),
    issues = new Set<string>(),
    links = new Set<string>();
  const elements: ElementInfo[] = [],
    components: State["components"] = [],
    headings: string[] = [];
  const groups = new Map<string, string[]>();
  const resolvedIds = new Map<string, string>();
  // Unknown option labels can be customer or staff records. Preserve counts
  // and partial coverage unless the value is a recognizable UI enumeration.
  const optionLabel = (value: string | null) => {
    const text = sanitize(value);
    return /^(?:all|none|active|inactive|archived|draft|pending|approved|rejected|open|closed|ready|new|standard|high|medium|low|yes|no|enabled|disabled|ascending|descending|tất cả|hoạt động|chờ duyệt|\d{1,3})$/iu.test(
      text,
    )
      ? text
      : "";
  };
  for (const frame of page.frames()) {
    let chain;
    try {
      chain = await frameScope(frame, c);
    } catch {
      chain = null;
    }
    if (!chain) {
      issues.add("frame_blocked_or_unresolved");
      continue;
    }
    if (
      await frame.evaluate(() =>
        Array.from(document.querySelectorAll("*")).some(
          (el) => el.localName.includes("-") && !el.shadowRoot,
        ),
      )
    )
      issues.add("opaque_custom_element");
    const handles = await frame.locator(inventory).elementHandles();
    const local: {
      element: ElementInfo;
      handle: (typeof handles)[number];
      root: Root;
      legacyId: string;
    }[] = [];
    try {
      if (handles.length > 1500) issues.add("element_cap");
      for (const handle of handles.slice(0, 1500)) {
        if (!routeUrl(c, frame.url())) {
          issues.add("frame_changed");
          break;
        }
        const n = await handle.evaluate(inspectNode);

        if (n.tag === "canvas") issues.add("canvas_unsupported");
        const attrs = n.attributes;
        for (const [k, v] of Object.entries(attrs))
          if (typeof v === "string") {
            const s = sanitize(v);
            if (s) attrs[k] = s;
            else delete attrs[k];
          }
        const role = sanitize(n.role),
          name = sanitize(n.name),
          text = sanitize(n.text),
          containerChain: Selector[] = [];
        let root: Root = frame;
        const parent: Selector | null = stable(n.parentTest)
          ? { strategy: "testId", value: n.parentTest }
          : sanitize(n.parentName) && n.parentRole
            ? {
                strategy: "role",
                role: n.parentRole,
                name: sanitize(n.parentName),
                exact: true,
              }
            : null;
        if (parent) {
          const p = locate(frame, parent);
          if (
            (await p.count()) === 1 &&
            (await p.evaluate((el, h) => el.contains(h), handle))
          ) {
            root = p;
            containerChain.push(parent);
          }
        }
        const candidates: Selector[] = [];
        const ariaName = sanitize(n.ariaName);
        if (stable(attrs.testId))
          candidates.push({ strategy: "testId", value: attrs.testId });
        if (role && ariaRoles.has(role)) {
          if (name)
            candidates.push({ strategy: "role", role, name, exact: true });
          if (ariaName && ariaName !== name)
            candidates.push({
              strategy: "role",
              role,
              name: ariaName,
              exact: true,
            });
        }
        if (sanitize(n.label))
          candidates.push({ strategy: "label", value: sanitize(n.label) });
        for (const key of ["id", "name"])
          if (stable(attrs[key]))
            candidates.push({
              strategy: "css",
              value: n.tag + "[" + key + '="' + attrs[key] + '"]',
            });
        if (attrs.placeholder)
          candidates.push({
            strategy: "placeholder",
            value: String(attrs.placeholder),
          });
        if (text) candidates.push({ strategy: "text", value: text });
        const xpath =
          !n.shadow && stable(attrs.id)
            ? ".//" + n.tag + '[@id="' + attrs.id + '"]'
            : null;
        if (xpath) candidates.push({ strategy: "xpath", value: xpath });
        const locators: Candidate[] = [];
        for (const s of candidates)
          locators.push(await verify(root, s, handle));
        if (!locators.some((candidate) => candidate.identityMatch)) {
          const fallbacks: string[] = [];
          const safeTitle =
            typeof attrs.title === "string" ? sanitize(attrs.title) : "";
          if (
            safeTitle &&
            !/^\d+$/.test(safeTitle) &&
            /^[a-zA-Z0-9\s./&()+-]{1,64}$/.test(safeTitle)
          ) {
            fallbacks.push(n.tag + "[title=" + JSON.stringify(safeTitle) + "]");
          }
          if (
            text &&
            !n.row &&
            (["button", "a"].includes(n.tag) ||
              ["tab", "menuitem"].includes(role)) &&
            /^[a-zA-Z0-9\s./&()?:,+-]{1,72}$/.test(text)
          ) {
            const roleQual =
              n.tag !== "button" && n.tag !== "a" && ariaRoles.has(role)
                ? '[role="' + role + '"]'
                : "";
            fallbacks.push(
              n.tag + roleQual + ":has(:text-is(" + JSON.stringify(text) + "))",
            );
          }
          const safeFormLabel = sanitize(n.formLabel);
          if (
            safeFormLabel &&
            /^[a-zA-Z0-9\s./&()?:,+-]{1,72}$/.test(safeFormLabel)
          ) {
            const inputType =
              n.tag === "input" &&
              typeof attrs.type === "string" &&
              /^[a-z-]+$/.test(attrs.type)
                ? '[type="' + attrs.type + '"]'
                : "";
            fallbacks.push(
              ".ant-form-item:has(.ant-form-item-label label:text-is(" +
                JSON.stringify(safeFormLabel) +
                ")) " +
                n.tag +
                inputType,
            );
          }
          for (const value of [...fallbacks, ...n.structuralSelectors]) {
            const candidate = await verify(
              root,
              { strategy: "css", value },
              handle,
            );
            if (candidate.identityMatch) {
              locators.push(candidate);
              break;
            }
          }
        }
        if (!locators.some((candidate) => candidate.identityMatch)) {
          for (const value of await handle.evaluate(structuralFallback, {
            routes: c.application.allowedPathPrefixes,
          })) {
            const candidate = await verify(
              root,
              { strategy: "css", value },
              handle,
            );
            if (candidate.identityMatch) locators.push(candidate);
          }
        }
        const best = locators.find((l) => l.status === "VERIFIED"),
          scope = { frameChain: chain, containerChain };
        // Read the browser accessibility representation only for a verified leaf.
        // Store just the role/name line; descendants may be user data.
        let accessibleName = name;
        if (
          best &&
          !n.row &&
          [
            "button",
            "textbox",
            "searchbox",
            "link",
            "heading",
            "tab",
            "menuitem",
            "checkbox",
            "switch",
            "radio",
            "combobox",
          ].includes(role)
        ) {
          const ax = await locate(root, best).ariaSnapshot({
            timeout: c.browser.timeoutMs,
          });
          const line = ax.split("\n", 1)[0].match(/^- [\w-]+ "([^"]*)"/);
          if (line) accessibleName = sanitize(line[1]);
        }
        const visible = await handle.isVisible(),
          enabled = await handle.isEnabled();
        if (role === "heading" && visible && text) headings.push(text);
        if (attrs.id && !stable(attrs.id)) attrs.unstableId = true;
        const legacyId = hash([
          scope,
          role,
          [attrs.testId, attrs.id, attrs.name].find(stable) ?? name,
          attrs.tag,
          attrs.type,
        ]);
        const members = groups.get(legacyId) ?? [];
        const identity = hash([legacyId, members.length]);
        members.push(identity);
        groups.set(legacyId, members);
        resolvedIds.set(identity, best ? hash([legacyId, best.id]) : identity);
        if (n.href) {
          const link = routeUrl(c, n.href);
          if (link) {
            links.add(link);
            attrs.href = publicRoute(c, link);
          } else issues.add("route_blocked");
        }
        const e: ElementInfo = {
          elementId: identity,
          role,
          semanticName: name || role,
          accessibleName,
          text,
          aliases: [],
          attributes: attrs,
          scope,
          visible,
          enabled,
          xpath,
          preferredLocatorId: best?.id ?? null,
          locators,
        };

        elements.push(e);
        local.push({ element: e, handle, root, legacyId });
        if (n.tag === "table" || role === "grid")
          components.push({
            type: "table",
            elementId: identity,
            columns: n.columns.map((col) => ({
              ...col,
              name: sanitize(col.name),
            })),
            rowCount: n.rowCount,
            ...(n.totalRows !== null ? { declaredRows: n.totalRows } : {}),
            ...(n.totalRows !== null && n.totalRows > n.rowCount + 1
              ? { coverage: "partial" as const, reason: "virtual_rows_only" }
              : {}),
            ...(sanitize(n.rowKey) ? { rowKeyColumn: sanitize(n.rowKey) } : {}),
            rowActionTemplates: sanitize(n.rowKey)
              ? [...new Set(n.rowActions.filter(stable))].map((name) => ({
                  name,
                  rowKeyParameter: sanitize(n.rowKey),
                  actionRole: "button",
                  status: "UNVERIFIED" as const,
                }))
              : [],
          });
        if (n.totalRows !== null && n.totalRows > n.rowCount + 1)
          issues.add("virtual_rows_only");
        if (n.tag === "select") {
          const opts = await handle.evaluate(
            (el, max) =>
              Array.from((el as HTMLSelectElement).options)
                .slice(0, max + 1)
                .map((o) => ({
                  label: o.text,
                  value: o.getAttribute("value"),
                  disabled: o.disabled,
                  defaultSelected: o.defaultSelected,
                })),
            c.discovery.maxOptions,
          );
          const partial =
            opts.length > c.discovery.maxOptions ||
            opts.some((o) => !optionLabel(o.label));
          components.push({
            type: "dropdown",
            elementId: identity,
            coverage: partial ? "partial" : "complete",
            ...(partial ? { reason: "cap_or_redacted" } : {}),
            observedOptionCount: Math.min(opts.length, c.discovery.maxOptions),
            defaultOptions: opts
              .filter((o) => o.defaultSelected)
              .map((o) => optionLabel(o.label))
              .filter(Boolean),
            options: opts.slice(0, c.discovery.maxOptions).map((o) => ({
              disabled: o.disabled,
              label: optionLabel(o.label),
              value: optionLabel(o.label) ? optionLabel(o.value) || null : null,
            })),
          });
          if (partial) issues.add("options_partial");
        } else if (role === "listbox" || role === "combobox") {
          const rendered = await handle.evaluate((node, limit) => {
            if (!(node instanceof Element)) return [];
            const id =
              node.getAttribute("aria-controls") ||
              node.getAttribute("aria-owns");
            const box = id ? node.ownerDocument.getElementById(id) : node;
            if (!box) return [];
            return Array.from(box.querySelectorAll("[role=option]"))
              .slice(0, limit)
              .map((o) => ({
                label: o.textContent ?? "",
                disabled: o.getAttribute("aria-disabled") === "true",
              }));
          }, c.discovery.maxOptions);
          components.push({
            type: "dropdown",
            elementId: identity,
            coverage: "partial",
            reason: rendered.some((o) => !optionLabel(o.label))
              ? "options_redacted"
              : "rendered_options_only",
            observedOptionCount: rendered.length,
            options: rendered.map((o) => ({
              ...o,
              label: optionLabel(o.label),
            })),
          });
          issues.add("remote_options_not_exhaustive");
        } else if (n.pagination)
          components.push({
            type: "pagination",
            elementId: identity,
            coverage: "partial",
            reason: "traversal_unverified",
          });
        else {
          const types: Record<string, State["components"][number]["type"]> = {
            dialog: "dialog",
            tablist: "tabs",
            tab: "tabs",
            combobox: "dropdown",
            listbox: "dropdown",
            searchbox: "search",
            form: "form",
            checkbox: "checkbox",
            radio: "radio",
            switch: "switch",
            menu: "menu",
          };
          const type =
            (role === "dialog" && attrs["data-component"] === "drawer"
              ? "drawer"
              : types[role]) ??
            (attrs["aria-expanded"] ? "accordion" : undefined);
          if (attrs["data-component"] === "filter")
            components.push({ type: "filter", elementId: identity });
          if (type)
            components.push({
              type,
              elementId: identity,
              coverage: type === "dropdown" ? "partial" : "unknown",
            });
        }
      }
      // Walk from parents to children so a newly verified menu item or form
      // can immediately scope its otherwise ambiguous icons and controls.
      const ancestry = await frame.evaluate(
        (nodes) => {
          const indices = new Map(nodes.map((node, index) => [node, index]));
          return nodes.map((node) => {
            const parents: number[] = [];
            for (let p = node.parentElement; p; p = p.parentElement) {
              const index = indices.get(p as HTMLElement);
              if (index !== undefined) parents.push(index);
            }
            return parents;
          });
        },
        local.map((item) => item.handle),
      );
      const order = local
        .map((_, i) => i)
        .sort((a, b) => ancestry[a].length - ancestry[b].length);
      for (const i of order) {
        const item = local[i],
          el = item.element;
        if (el.preferredLocatorId) continue;
        for (const j of ancestry[i]) {
          const parent = local[j];
          const anchor = parent.element.locators.find(
            (l) => l.id === parent.element.preferredLocatorId,
          );
          if (!anchor) continue;
          const { strategy, value, role, name, exact } = anchor;
          const selector: Selector = {
            strategy,
            ...(value ? { value } : {}),
            ...(role ? { role, name, exact } : {}),
          };
          const root = locate(parent.root, selector);
          const values = await item.handle.evaluate(structuralFallback, {
            within: parent.handle,
            routes: c.application.allowedPathPrefixes,
          });
          const candidates: Selector[] = values.map((value) => ({
            strategy: "css",
            value,
          }));
          for (const l of el.locators) {
            if (l.strategy === "role")
              candidates.push({
                strategy: l.strategy,
                role: l.role,
                name: l.name,
                exact: true,
              });
            else if (l.value)
              candidates.push({ strategy: l.strategy, value: l.value });
          }
          for (const candidate of candidates) {
            const verified = await verify(root, candidate, item.handle);
            if (!verified.identityMatch) continue;
            el.scope = {
              ...parent.element.scope,
              containerChain: [
                ...parent.element.scope.containerChain,
                selector,
              ],
            };
            el.locators = [verified];
            el.preferredLocatorId = verified.id;
            el.xpath = candidate.strategy === "xpath" ? candidate.value! : null;
            item.root = root;
            resolvedIds.set(
              el.elementId,
              hash([item.legacyId, el.scope, verified.id]),
            );
            break;
          }
          if (el.preferredLocatorId) break;
        }
      }
    } catch {
      issues.add("detached_or_changed");
    } finally {
      await Promise.all(handles.map((h) => h.dispose().catch(() => {})));
    }
  }
  const legacyIds = new Map<string, string>();
  for (const [legacyId, members] of groups) {
    if (members.length === 1) resolvedIds.set(members[0], legacyId);
    else for (const member of members) legacyIds.set(member, legacyId);
  }
  for (const el of elements) {
    const legacyId = legacyIds.get(el.elementId);
    if (legacyId) {
      el.attributes.legacyElementKey = legacyId;
      if (!el.preferredLocatorId) {
        el.attributes.snapshotIdentityOnly = true;
        issues.add("indistinguishable_elements");
      }
    }
  }
  for (const item of [...elements, ...components]) {
    item.elementId = resolvedIds.get(item.elementId)!;
  }
  const sorted = elements.sort((a, b) =>
    a.elementId.localeCompare(b.elementId),
  );
  const fingerprint = hash([
    headings,
    sorted.map((e) => [
      e.elementId,
      e.visible,
      e.enabled,
      e.accessibleName,
      e.attributes["aria-expanded"],
      e.attributes["aria-selected"],
      e.attributes.checked,
    ]),
    components,
  ]);
  const stateId = pageId + "." + fingerprint;
  for (const item of [...elements, ...components])
    item.elementId = stateId + "." + item.elementId;
  const state: State = {
    kind: "state",
    schemaVersion: "1.0.0",
    pageId,
    stateId,
    fingerprint,
    observedAt: new Date().toISOString(),
    revision: 1,
    coverage: issues.size ? "partial" : "complete",
    headings,
    elements,
    components,
  };
  if (raw !== routeUrl(c, page.url())) fail("POLICY_DENIED");
  return {
    durationMs: Math.round(performance.now() - started),
    state,
    url,
    title: sanitize(await page.title()),
    links: [...links],
    issues: [...issues],
  };
}
export type Capture = Awaited<ReturnType<typeof capture>>;
