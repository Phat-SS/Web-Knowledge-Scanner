import type { Page } from "playwright";
import type { CrawlerConfig } from "./config.js";
import { type AuthManager, SessionExpired } from "./auth.js";
import {
  type Raw,
  type Structure,
  collectRaw,
  collectStructure,
} from "./extract.js";
import {
  type LocatorInfo,
  type Stability,
  resolveLocator,
  toLocator,
} from "./locators.js";
import {
  type Log,
  maskPII,
  pathAllowed,
  slug,
  templatePath,
  urlKey,
} from "./util.js";

export interface ElementKB {
  key: string;
  role: string;
  name: string;
  tag: string;
  text?: string;
  label?: string;
  placeholder?: string;
  href?: string;
  widget?: string;
  variant?: string;
  disabled: boolean;
  interactive: boolean;
  container: { kind: string; title: string | null };
  field?: {
    kind: string;
    required: boolean;
    help: string | null;
    maxLength: string | null;
  };
  state?: { selected?: boolean; checked?: boolean; expanded?: boolean };
  locator: LocatorInfo;
  verified: boolean;
  stability: Stability | null;
  options?: { labels?: string[]; count: number; complete: boolean };
  menuItems?: string[];
  icons?: string[];
}
export interface StateKB {
  id: string;
  kind: "tab" | "dialog" | "drawer" | "menu";
  title: string | null;
  trigger: { name: string; key: string; role: string; code: string | null };
  url: string;
  headings: string[];
  tables: Structure["tables"];
  elements: ElementKB[];
  closed?: boolean;
}
export interface TransitionKB {
  trigger: { name: string; key: string };
  from: string;
  to: string;
  kind: "navigation" | "new-tab";
}
export interface ApiKB {
  method: string;
  path: string;
  statuses: number[];
  queryKeys: string[];
  bodyKeys: string[];
  count: number;
}
export interface PageKB {
  schema: "wks-crawler/1";
  id: string;
  key: string;
  route: string;
  query: string;
  url: string;
  finalUrl: string;
  redirected: boolean;
  title: string;
  scannedAt: string;
  status: "ok" | "partial";
  relogins: number;
  readiness: { pageApis: string[]; spinner: string };
  headings: string[];
  breadcrumbs: string[];
  alerts: string[];
  accessDenied: boolean;
  elements: ElementKB[];
  tables: Structure["tables"];
  states: StateKB[];
  transitions: TransitionKB[];
  links: string[];
  apis: ApiKB[];
  warnings: string[];
  stats: { elements: number; verified: number; probes: Record<string, number> };
}

export interface Ctx {
  cfg: CrawlerConfig;
  auth: AuthManager;
  log: Log;
  deadline: number;
}
const over = (c: Ctx) => Date.now() > c.deadline;

export async function settle(page: Page, cfg: CrawlerConfig) {
  await page
    .waitForFunction(
      (sel) => !document.querySelector(sel),
      cfg.limits.spinnerSelector,
      { timeout: 15000 },
    )
    .catch(() => {});
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
  let last = -1;
  for (let i = 0; i < 4; i++) {
    const n = await page
      .evaluate(() => document.getElementsByTagName("*").length)
      .catch(() => -1);
    if (n === last) break;
    last = n;
    await page.waitForTimeout(cfg.limits.settleMs);
  }
}

export async function navigate(page: Page, url: string, c: Ctx) {
  c.auth.dirty = false;
  const res = await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: c.cfg.limits.navigationTimeoutMs,
  });
  if (res?.status() === 401) throw new SessionExpired();
  // wait for the app shell OR a logged-out screen, whichever comes first
  const shell = page.locator(c.cfg.auth.successMarker).first();
  const out = c.cfg.auth.loggedOutMarkers.map((m) => page.locator(m).first());
  await Promise.race([
    shell.waitFor({ state: "visible", timeout: c.cfg.limits.navigationTimeoutMs }),
    ...out.map((l) => l.waitFor({ state: "visible", timeout: c.cfg.limits.navigationTimeoutMs })),
    page.waitForURL((u) => c.auth.isLoginPath(u.href), {
      timeout: c.cfg.limits.navigationTimeoutMs,
    }),
  ]).catch(() => {});
  await c.auth.guard(page);
  if (!(await shell.isVisible().catch(() => false)))
    throw new Error("APP_SHELL_NOT_VISIBLE");
  await settle(page, c.cfg);
  await c.auth.guard(page);
}

/* ---------------------------------- elements --------------------------------- */

function elementKey(r: Raw, used: Map<string, number>): string {
  const base = slug(
    r.name || r.field?.label || r.placeholder || r.testid || r.id || r.tag,
  ).toLowerCase();
  const scope = r.container.kind + (r.container.title ? `:${slug(r.container.title)}` : "");
  const k = `${r.role}:${base}@${scope}`;
  const n = (used.get(k) ?? 0) + 1;
  used.set(k, n);
  return n === 1 ? k : `${k}#${n}`;
}

async function toKB(
  page: Page,
  raws: Raw[],
): Promise<ElementKB[]> {
  const used = new Map<string, number>();
  const infos: LocatorInfo[] = new Array(raws.length);
  const CHUNK = 8;
  for (let i = 0; i < raws.length; i += CHUNK) {
    await Promise.all(
      raws.slice(i, i + CHUNK).map(async (r, j) => {
        infos[i + j] = await resolveLocator(page, r);
      }),
    );
  }
  return raws.map((r, i) => {
    const locator = infos[i]!;
    const el: ElementKB = {
      key: elementKey(r, used),
      role: r.role,
      name: r.name,
      tag: r.tag,
      disabled: r.disabled,
      interactive: r.interactive,
      container: { kind: r.container.kind, title: r.container.title },
      locator,
      verified: !!locator.preferred,
      stability: locator.preferred?.stability ?? null,
    };
    if (r.text) el.text = r.text;
    if (r.icons.length) el.icons = r.icons;
    if (r.field?.label) el.label = r.field.label;
    if (r.placeholder) el.placeholder = r.placeholder;
    if (r.href && !r.href.startsWith("javascript")) el.href = r.href.replace(/[?#].*$/, (m) => (m.startsWith("#") ? "" : m));
    if (r.widget) el.widget = r.widget;
    if (r.variant) el.variant = r.variant;
    if (r.field)
      el.field = {
        kind: r.field.kind,
        required: r.field.required,
        help: r.field.help,
        maxLength: r.field.maxLength,
      };
    const state: NonNullable<ElementKB["state"]> = {};
    if (r.selected !== null) state.selected = r.selected;
    if (r.checked !== null) state.checked = r.checked;
    if (r.expanded !== null) state.expanded = r.expanded;
    if (Object.keys(state).length) el.state = state;
    return el;
  });
}

export async function captureElements(
  page: Page,
  c: Ctx,
  root: string | null,
  prefix: string,
  max = c.cfg.limits.maxElementsPerState,
) {
  const raws = await collectRaw(page, root, prefix, max);
  const elements = await toKB(page, raws);
  const popup = new Map(raws.map((r, i) => [elements[i]!.key, r.popup]));
  return { raws, elements, popup };
}

function locatorFor(page: Page, el: ElementKB) {
  if (el.locator.preferred) return toLocator(page, el.locator.preferred);
  const p = el.locator.positional;
  return p ? toLocator(page, p.candidate).nth(p.nth) : null;
}
export const codeFor = (el: ElementKB): string | null =>
  el.locator.preferred?.code ??
  (el.locator.positional
    ? `${el.locator.positional.candidate.code}.nth(${el.locator.positional.nth}) /* POSITIONAL: ${el.locator.positional.of} matches */`
    : null);

/* ----------------------------------- probes ---------------------------------- */

async function closeOverlay(page: Page): Promise<boolean> {
  const open = () =>
    page
      .evaluate(() =>
        Array.from(
          document.querySelectorAll(
            ".ant-modal-content, .ant-drawer-content, .ant-popover:not(.ant-popover-hidden)",
          ),
        ).some((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden";
        }),
      )
      .catch(() => false);
  for (const how of ["escape", "x", "cancel"] as const) {
    if (!(await open())) return true;
    if (how === "escape") await page.keyboard.press("Escape").catch(() => {});
    else if (how === "x")
      await page.locator(".ant-modal-close:visible, .ant-drawer-close:visible").first().click({ timeout: 1500 }).catch(() => {});
    else
      await page
        .getByRole("button", { name: /^(cancel|close|no)$/i })
        .first()
        .click({ timeout: 1500 })
        .catch(() => {});
    await page
      .waitForFunction(
        () =>
          !Array.from(document.querySelectorAll(".ant-modal-content, .ant-drawer-content")).some((e) => {
            const r = e.getBoundingClientRect();
            return r.width > 0 && r.height > 0;
          }),
        undefined,
        { timeout: 2000 },
      )
      .catch(() => {});
  }
  return !(await open());
}

async function readOptions(page: Page, max: number) {
  return page.evaluate((cap) => {
    const dd = Array.from(
      document.querySelectorAll(".ant-select-dropdown:not(.ant-select-dropdown-hidden)"),
    ).pop();
    if (!dd) return null;
    const holder = dd.querySelector(".rc-virtual-list-holder");
    const seen = new Set<string>();
    const read = () => {
      for (const o of Array.from(dd.querySelectorAll(".ant-select-item-option"))) {
        const t = (o.getAttribute("title") ?? (o as HTMLElement).innerText ?? "").replace(/\s+/g, " ").trim();
        if (t) seen.add(t);
      }
    };
    read();
    let guard = 0;
    while (holder && seen.size < cap && guard++ < 8) {
      const before = seen.size;
      holder.scrollTop += holder.clientHeight;
      read();
      if (seen.size === before) break;
    }
    if (holder) holder.scrollTop = 0;
    const loading = !!dd.querySelector(".ant-spin, .ant-select-item-empty");
    return { labels: Array.from(seen).slice(0, cap), total: seen.size, loading, scrollable: !!holder && holder.scrollHeight > holder.clientHeight + 4 };
  }, max);
}

async function probeSelects(
  page: Page,
  c: Ctx,
  els: ElementKB[],
  warnings: string[],
  stats: Record<string, number>,
) {
  const { limits, probe } = c.cfg;
  let n = 0;
  for (const el of els) {
    if (n >= limits.maxSelectsPerState || over(c)) break;
    if (!/^ant-select/.test(el.widget ?? "") || el.disabled) continue;
    const loc = locatorFor(page, el);
    if (!loc) {
      warnings.push(`select_unlocatable:${el.key}`);
      continue;
    }
    n++;
    try {
      await loc.click({ timeout: 4000 });
      let opts = null as Awaited<ReturnType<typeof readOptions>>;
      for (let i = 0; i < 6; i++) {
        await page.waitForTimeout(300);
        opts = await readOptions(page, limits.maxOptionsPerSelect);
        if (opts && opts.total > 0 && !opts.loading) break;
      }
      if (opts) {
        el.options = {
          count: opts.total,
          complete: opts.total < limits.maxOptionsPerSelect && !opts.scrollable,
          ...(probe.optionLabels
            ? { labels: opts.labels.map(maskPII) }
            : {}),
        };
        stats.selects = (stats.selects ?? 0) + 1;
      } else warnings.push(`select_no_dropdown:${el.key}`);
      await page.keyboard.press("Escape").catch(() => {});
      await page
        .locator(".ant-select-dropdown:not(.ant-select-dropdown-hidden)")
        .first()
        .waitFor({ state: "hidden", timeout: 1500 })
        .catch(() => {});
      await c.auth.guard(page);
    } catch (e) {
      if (e instanceof SessionExpired) throw e;
      warnings.push(`select_probe_failed:${el.key}`);
      await page.keyboard.press("Escape").catch(() => {});
    }
  }
}

async function probeMenus(
  page: Page,
  c: Ctx,
  els: ElementKB[],
  popup: Map<string, boolean>,
  warnings: string[],
  stats: Record<string, number>,
) {
  let n = 0;
  for (const el of els) {
    if (n >= c.cfg.limits.maxMenusPerPage || over(c)) break;
    if (!popup.get(el.key) || el.disabled || el.container.kind === "sidebar") continue;
    const loc = locatorFor(page, el);
    if (!loc) continue;
    n++;
    try {
      await loc.click({ timeout: 3000 });
      await page
        .locator(".ant-dropdown:not(.ant-dropdown-hidden)")
        .first()
        .waitFor({ state: "visible", timeout: 2000 })
        .catch(() => {});
      const items = await page.evaluate(() =>
        Array.from(
          document.querySelectorAll(
            ".ant-dropdown:not(.ant-dropdown-hidden) [role=menuitem]",
          ),
        )
          .map((e) => (e as HTMLElement).innerText.replace(/\s+/g, " ").trim())
          .filter(Boolean)
          .slice(0, 30),
      );
      if (items.length) {
        el.menuItems = items;
        stats.menus = (stats.menus ?? 0) + 1;
      }
      await page.keyboard.press("Escape").catch(() => {});
      await c.auth.guard(page);
    } catch (e) {
      if (e instanceof SessionExpired) throw e;
      warnings.push(`menu_probe_failed:${el.key}`);
      await page.keyboard.press("Escape").catch(() => {});
    }
  }
}

async function probeTabs(
  page: Page,
  c: Ctx,
  els: ElementKB[],
  known: Set<string>,
  states: StateKB[],
  warnings: string[],
  stats: Record<string, number>,
): Promise<boolean> {
  const tabs = els.filter(
    (e) => e.role === "tab" && e.container.kind === "tab-nav" && !e.disabled,
  );
  const initial = tabs.find((t) => t.state?.selected);
  let changed = false;
  let i = 0;
  for (const tab of tabs) {
    if (tab.state?.selected || i >= c.cfg.limits.maxTabsPerPage || over(c)) continue;
    const loc = locatorFor(page, tab);
    if (!loc) {
      warnings.push(`tab_unlocatable:${tab.key}`);
      continue;
    }
    i++;
    try {
      await loc.click({ timeout: 4000 });
      changed = true;
      await settle(page, c.cfg);
      await c.auth.guard(page);
      const structure = await collectStructure(page, null);
      const { elements } = await captureElements(page, c, null, `t${i}-`);
      const fresh = elements.filter((e) => !known.has(e.key));
      states.push({
        id: `tab:${slug(tab.name)}`,
        kind: "tab",
        title: tab.name,
        trigger: { name: tab.name, key: tab.key, role: tab.role, code: codeFor(tab) },
        url: page.url(),
        headings: structure.headings,
        tables: structure.tables,
        elements: fresh,
      });
      stats.tabs = (stats.tabs ?? 0) + 1;
    } catch (e) {
      if (e instanceof SessionExpired) throw e;
      warnings.push(`tab_probe_failed:${tab.key}`);
    }
  }
  if (changed && initial) {
    const back = locatorFor(page, initial);
    await back?.click({ timeout: 3000 }).catch(() => {});
    await settle(page, c.cfg);
  }
  return changed;
}

function openerOk(el: ElementKB, c: Ctx): boolean {
  if (el.disabled || !el.interactive) return false;
  if (!/^(button|link)$/.test(el.role)) return false;
  if (!["main", "card", "header", "form"].includes(el.container.kind)) return false;
  if (el.href && !/^(#|javascript)/.test(el.href)) return false; // real links are crawled, not clicked
  const name = (el.text || el.name).trim();
  if (!name || /\d/.test(name)) return false;
  const deny = new RegExp(c.cfg.probe.denyPatterns.join("|"), "i");
  if (deny.test(name) || deny.test(el.icons?.join(" ") ?? "")) return false;
  return c.cfg.probe.openerPatterns.some((p) => new RegExp(p, "i").test(name));
}

async function probeDialogs(
  page: Page,
  c: Ctx,
  els: ElementKB[],
  states: StateKB[],
  transitions: TransitionKB[],
  links: Set<string>,
  warnings: string[],
  stats: Record<string, number>,
  pageUrl: string,
) {
  const openers = els.filter((e) => openerOk(e, c)).slice(0, c.cfg.limits.maxOpenersPerPage);
  let i = 0;
  for (const op of openers) {
    if (over(c)) {
      warnings.push("page_budget_exceeded");
      break;
    }
    const loc = locatorFor(page, op);
    if (!loc) {
      warnings.push(`opener_unlocatable:${op.key}`);
      continue;
    }
    i++;
    const beforePath = new URL(page.url()).pathname;
    try {
      await closeOverlay(page);
      await loc.click({ timeout: 4000 });
      await page
        .waitForFunction(
          () =>
            Array.from(
              document.querySelectorAll(".ant-modal-content, .ant-drawer-content, .ant-popover-inner"),
            ).some((e) => e.getBoundingClientRect().width > 0),
          undefined,
          { timeout: 3000 },
        )
        .catch(() => {});
      await c.auth.guard(page);
      const afterPath = new URL(page.url()).pathname;
      if (afterPath !== beforePath) {
        const to = page.url();
        transitions.push({
          trigger: { name: op.name, key: op.key },
          from: pageUrl,
          to,
          kind: "navigation",
        });
        if (pathAllowed(afterPath, c.cfg)) links.add(to);
        await navigate(page, pageUrl, c);
        continue;
      }
      const marked = await page.evaluate(() => {
        document.querySelectorAll("[data-wks-root]").forEach((e) => e.removeAttribute("data-wks-root"));
        const t = Array.from(
          document.querySelectorAll(".ant-modal-content, .ant-drawer-content"),
        ).filter((e) => e.getBoundingClientRect().width > 0).pop();
        if (!t) return null;
        t.setAttribute("data-wks-root", "1");
        return t.closest(".ant-drawer") ? "drawer" : "dialog";
      });
      if (!marked) {
        warnings.push(`opener_no_overlay:${op.key}`);
        continue;
      }
      const root = '[data-wks-root="1"]';
      const structure = await collectStructure(page, root);
      const cap = await captureElements(page, c, root, `d${i}-`, 300);
      await probeSelects(page, c, cap.elements, warnings, stats);
      const closed = await closeOverlay(page);
      if (!closed) warnings.push(`overlay_not_closed:${op.key}`);
      states.push({
        id: `${marked}:${slug(op.name)}`,
        kind: marked as "dialog" | "drawer",
        title: structure.headings[0] ?? null,
        trigger: { name: op.name, key: op.key, role: op.role, code: codeFor(op) },
        url: page.url(),
        headings: structure.headings,
        tables: structure.tables,
        elements: cap.elements,
        closed,
      });
      stats.dialogs = (stats.dialogs ?? 0) + 1;
      if (!closed) {
        await navigate(page, pageUrl, c);
      }
    } catch (e) {
      if (e instanceof SessionExpired) throw e;
      warnings.push(`opener_probe_failed:${op.key}`);
      await closeOverlay(page).catch(() => {});
    }
  }
}

/* ----------------------------------- capture --------------------------------- */

const MAX_API = 200;
export async function capturePage(
  page: Page,
  c: Ctx,
  target: { url: string; key: string; route: string; query: string },
  opts: { auth?: boolean } = {},
): Promise<PageKB> {
  const apis = new Map<string, ApiKB>();
  const onResponse = async (res: import("playwright").Response) => {
    const req = res.request();
    if (!["fetch", "xhr"].includes(req.resourceType()) || apis.size > MAX_API) return;
    let u: URL;
    try {
      u = new URL(res.url());
    } catch {
      return;
    }
    const path = templatePath(u.pathname);
    const k = `${req.method()} ${u.host}${path}`;
    const e = apis.get(k) ?? { method: req.method(), path: `${u.origin}${path}`, statuses: [], queryKeys: [], bodyKeys: [], count: 0 };
    e.count++;
    if (!e.statuses.includes(res.status())) e.statuses.push(res.status());
    for (const q of u.searchParams.keys()) if (!e.queryKeys.includes(q)) e.queryKeys.push(q);
    try {
      const body = req.postDataJSON() as unknown;
      if (body && typeof body === "object" && !Array.isArray(body))
        for (const q of Object.keys(body)) if (!e.bodyKeys.includes(q)) e.bodyKeys.push(q);
    } catch {
      /* not JSON */
    }
    apis.set(k, e);
  };
  page.on("response", onResponse);
  const warnings: string[] = [];
  const stats: Record<string, number> = {};
  const states: StateKB[] = [];
  const transitions: TransitionKB[] = [];
  const links = new Set<string>();
  try {
    c.deadline = Date.now() + c.cfg.limits.pageBudgetMs;
    if (opts.auth) {
      // already on the (logged-out) page; SPA forms render late
      await page.locator("input, button").first().waitFor({ state: "visible", timeout: 15000 }).catch(() => {});
      await settle(page, c.cfg);
    }
    else await navigate(page, target.url, c);
    const finalUrl = page.url();
    const pageApis = [...apis.values()]
      .filter((a) => a.method === "GET")
      .map((a) => new URL(a.path).pathname);
    const structure = await collectStructure(page, null);
    const base = await captureElements(page, c, null, "b");
    const elements = base.elements;
    const known = new Set(elements.map((e) => e.key));
    for (const el of elements)
      if (el.href && el.role === "link") {
        const k = urlKey(el.href, c.cfg, finalUrl);
        if (new URL(k.url).origin === new URL(c.cfg.app.baseUrl).origin && pathAllowed(k.route, c.cfg))
          links.add(k.url);
      }
    for (const t of structure.tables)
      for (const h of t.rowLinks) {
        const k = urlKey(h, c.cfg, finalUrl);
        if (pathAllowed(k.route, c.cfg)) links.add(k.url);
      }
    const { probe } = c.cfg;
    if (!opts.auth) {
      if (probe.selects) await probeSelects(page, c, elements, warnings, stats);
      if (probe.menus) await probeMenus(page, c, elements, base.popup, warnings, stats);
      let moved = false;
      if (probe.tabs) moved = await probeTabs(page, c, elements, known, states, warnings, stats);
      if (probe.dialogs) {
        if (moved && page.url() !== finalUrl) await navigate(page, target.url, c);
        await probeDialogs(page, c, elements, states, transitions, links, warnings, stats, target.url);
      }
    }
    if (structure.accessDenied) warnings.push("access_denied_or_not_found");
    const unverified = elements.filter((e) => e.interactive && !e.verified).length;
    if (unverified) warnings.push(`unverified_interactive:${unverified}`);
    const title = structure.headings[0] ?? (await page.title().catch(() => ""));
    const all = [...elements, ...states.flatMap((s) => s.elements)];
    return {
      schema: "wks-crawler/1",
      id: slug(target.key),
      key: target.key,
      route: target.route,
      query: target.query,
      url: target.url,
      finalUrl,
      redirected: new URL(finalUrl).pathname !== new URL(target.url).pathname,
      title,
      scannedAt: new Date().toISOString(),
      status: warnings.some((w) => !w.startsWith("unverified_interactive")) ? "partial" : "ok",
      relogins: c.auth.relogins,
      readiness: { pageApis: [...new Set(pageApis)], spinner: c.cfg.limits.spinnerSelector },
      headings: structure.headings,
      breadcrumbs: structure.breadcrumbs,
      alerts: structure.alerts,
      accessDenied: structure.accessDenied,
      elements,
      tables: structure.tables,
      states,
      transitions,
      links: [...links],
      apis: [...apis.values()],
      warnings,
      stats: {
        elements: all.length,
        verified: all.filter((e) => e.verified).length,
        probes: stats,
      },
    };
  } finally {
    page.off("response", onResponse);
    await page
      .evaluate(() =>
        document.querySelectorAll("[data-wks],[data-wks-root]").forEach((e) => {
          e.removeAttribute("data-wks");
          e.removeAttribute("data-wks-root");
        }),
      )
      .catch(() => {});
  }
}
