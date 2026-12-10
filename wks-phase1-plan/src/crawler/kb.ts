import path from "node:path";
import { readdir, readFile } from "node:fs/promises";
import type { CrawlerConfig } from "./config.js";
import type { ElementKB, PageKB } from "./capture.js";
import { codeFor } from "./capture.js";
import type { Checkpoint, NavItem } from "./state.js";
import { camel, pascal, writeAtomic } from "./util.js";

const SHELL = new Set(["sidebar", "header"]);
const isShell = (e: ElementKB) => SHELL.has(e.container.kind);
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 100);
const md = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

export async function writePage(dir: string, kb: PageKB) {
  await writeAtomic(path.join(dir, "pages", `${kb.id}.json`), JSON.stringify(kb));
  await writeAtomic(path.join(dir, "pages", `${kb.id}.md`), pageMarkdown(kb));
}

function elementRow(e: ElementKB): string {
  const code = codeFor(e);
  const opts = e.options
    ? ` options(${e.options.count}${e.options.complete ? "" : "+"}): ${(e.options.labels ?? []).slice(0, 12).join(", ")}`
    : "";
  const flags = [
    e.field?.required ? "required" : "",
    e.disabled ? "disabled" : "",
    e.field?.maxLength ? `max=${e.field.maxLength}` : "",
    e.variant === "primary" ? "primary" : e.variant === "danger" ? "danger" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `| ${md(e.name || e.key)} | ${e.field?.kind ?? e.role} | ${flags} | ${md(opts)} | ${code ? "`" + md(code) + "`" : "**NO UNIQUE LOCATOR**"} |`;
}
const HEAD = "| Name | Kind | Flags | Options | Locator (verified unique) |\n|---|---|---|---|---|";

export function pageMarkdown(kb: PageKB): string {
  const lines: string[] = [];
  lines.push(`# ${kb.title || kb.route}`);
  lines.push(
    `- URL: \`${kb.route}${kb.query ? "?" + kb.query : ""}\`${kb.redirected ? ` (redirects to \`${new URL(kb.finalUrl).pathname}\`)` : ""}`,
    `- Scanned: ${kb.scannedAt} · status: **${kb.status}** · verified locators: ${kb.stats.verified}/${kb.stats.elements}`,
    `- Wait for: \`${kb.readiness.spinner}\` detached` +
      (kb.readiness.pageApis.length ? ` and GET ${kb.readiness.pageApis.map((a) => "`" + a + "`").join(", ")}` : ""),
  );
  if (kb.breadcrumbs.length) lines.push(`- Breadcrumb: ${kb.breadcrumbs.join(" > ")}`);
  if (kb.headings.length) lines.push(`- Headings: ${kb.headings.slice(0, 12).map(md).join(" · ")}`);
  const section = (title: string, els: ElementKB[]) => {
    if (!els.length) return;
    lines.push("", `## ${title}`, HEAD, ...els.map(elementRow));
  };
  const own = kb.elements.filter((e) => !isShell(e) && e.interactive);
  const fields = own.filter((e) => e.field);
  section("Form controls", fields);
  section("Buttons", own.filter((e) => !e.field && e.role === "button"));
  section("Tabs", own.filter((e) => e.role === "tab"));
  section("Links", own.filter((e) => !e.field && e.role === "link").slice(0, 40));
  section("Other controls", own.filter((e) => !e.field && !["button", "tab", "link"].includes(e.role)));
  for (const e of own.filter((x) => x.menuItems?.length))
    lines.push("", `Menu **${e.name || e.key}** items: ${e.menuItems!.join(" · ")}`);
  if (kb.tables.length) {
    lines.push("", "## Tables");
    kb.tables.forEach((t, i) => {
      lines.push(
        `${i + 1}. ${t.container ? `(card "${t.container}") ` : ""}columns: ${t.headers.filter(Boolean).join(" | ")}`,
        `   - rows seen: ${t.rowCount}${t.empty ? " (empty state)" : ""}, sortable: ${t.sortable.join(", ") || "none"}, selection: ${t.hasSelection}, pagination: ${t.pagination.present}${t.pagination.total ? ` (${t.pagination.total})` : ""}`,
        `   - row actions: ${t.rowActions.map((a) => a.aria || a.icon || a.text).filter(Boolean).join(", ") || "none"}`,
      );
    });
  }
  for (const s of kb.states) {
    lines.push("", `## ${s.kind === "tab" ? "Tab" : s.kind === "menu" ? "Menu" : "Dialog"}: ${s.title ?? s.id}`);
    lines.push(`Open with: ${s.trigger.code ? "`" + md(s.trigger.code) + "`" : s.trigger.name}${s.kind === "tab" ? "" : s.closed === false ? " (**did not close cleanly**)" : ""}`);
    const els = s.elements.filter((e) => !isShell(e) && e.interactive);
    if (els.length) lines.push(HEAD, ...els.map(elementRow));
    for (const t of s.tables)
      lines.push(`Table columns: ${t.headers.filter(Boolean).join(" | ")}`);
  }
  if (kb.transitions.length) {
    lines.push("", "## Transitions");
    for (const t of kb.transitions)
      lines.push(`- ${t.trigger.name} → \`${new URL(t.to).pathname}\``);
  }
  if (kb.apis.length) {
    lines.push("", "## API calls observed");
    for (const a of kb.apis.slice(0, 40))
      lines.push(`- ${a.method} \`${new URL(a.path).pathname}\` → ${a.statuses.join("/")}${a.queryKeys.length ? ` ?${a.queryKeys.join("&")}` : ""}${a.bodyKeys.length ? ` body{${a.bodyKeys.join(",")}}` : ""}`);
  }
  if (kb.warnings.length) lines.push("", "## Warnings", ...kb.warnings.map((w) => `- ${w}`));
  return lines.join("\n") + "\n";
}

/* ---------------------------------- page objects ----------------------------- */

function usable(e: ElementKB) {
  return (
    e.interactive &&
    e.verified &&
    e.stability !== "low" &&
    e.locator.preferred !== null &&
    e.role !== "generic"
  );
}
const suffix: Record<string, string> = {
  button: "Button", textbox: "Input", searchbox: "Search", combobox: "Select", checkbox: "Checkbox",
  radio: "Radio", switch: "Switch", tab: "Tab", link: "Link", menuitem: "MenuItem", columnheader: "Header",
  spinbutton: "Number", treeitem: "TreeItem",
};
function props(els: ElementKB[], prefix: string, used: Set<string>): string[] {
  const out: string[] = [];
  for (const e of els.filter(usable)) {
    let base = camel(`${prefix}${e.name || e.label || e.key}`) || "element";
    if (/^\d/.test(base)) base = "el" + base;
    base += suffix[e.role] ?? "";
    let n = base,
      i = 2;
    while (used.has(n)) n = base + i++;
    used.add(n);
    const code = e.locator.preferred!.code.replace(/^page\./, "this.page.");
    out.push(`  /** ${e.stability} · ${e.locator.preferred!.strategy} */\n  get ${n}(): Locator {\n    return ${code};\n  }`);
  }
  return out;
}

export function pageObject(kb: PageKB, cfg: CrawlerConfig): string {
  const cls = pascal(kb.title.replace(/[^\w\s]/g, " ") || kb.route) + (kb.query ? pascal(kb.query) : "") + "Page";
  const used = new Set<string>();
  const members = props(kb.elements.filter((e) => !isShell(e)), "", used);
  for (const s of kb.states) {
    const p = (s.kind === "tab" ? "tab " : "dialog ") + (s.title ?? s.id) + " ";
    members.push(...props(s.elements.filter((e) => !isShell(e)), p, used));
  }
  return `// Generated by wks crawler from verified locators. Do not edit by hand; re-run the crawler.
import type { Locator, Page } from "@playwright/test";

export class ${cls} {
  static readonly route = ${JSON.stringify(kb.route + (kb.query ? "?" + kb.query : ""))};
  constructor(readonly page: Page) {}

  async goto() {
    await this.page.goto(${cls}.route);
    await this.waitReady();
  }
  async waitReady() {
    await this.page.locator(${JSON.stringify(cfg.auth.successMarker)}).first().waitFor({ state: "visible" });
    await this.page.locator(${JSON.stringify(cfg.limits.spinnerSelector)}).first().waitFor({ state: "detached" }).catch(() => {});
  }

${members.join("\n\n")}
}
`;
}

function shellObject(pages: PageKB[]): string {
  const seen = new Map<string, ElementKB>();
  for (const p of pages)
    for (const e of p.elements)
      if (isShell(e) && usable(e) && !seen.has(e.key)) seen.set(e.key, e);
  const used = new Set<string>();
  return `// Generated by wks crawler: sidebar + header shared by every page.
import type { Locator, Page } from "@playwright/test";

export class AppShell {
  constructor(readonly page: Page) {}

${props([...seen.values()], "", used).join("\n\n")}
}
`;
}

/* ----------------------------------- finalize -------------------------------- */

export interface FinalizeInput {
  dir: string;
  cfg: CrawlerConfig;
  cp: Checkpoint;
  nav: NavItem[];
}

async function loadPages(dir: string): Promise<PageKB[]> {
  const base = path.join(dir, "pages");
  let names: string[] = [];
  try {
    names = (await readdir(base)).filter((n) => n.endsWith(".json"));
  } catch {
    return [];
  }
  const pages: PageKB[] = [];
  for (const n of names.sort())
    pages.push(JSON.parse(await readFile(path.join(base, n), "utf8")) as PageKB);
  return pages;
}

export interface Readiness {
  verdict: "READY" | "NOT_READY";
  blockers: string[];
  metrics: Record<string, number>;
}

export async function finalize({ dir, cfg, cp, nav }: FinalizeInput) {
  const pages = await loadPages(dir);
  const allEls = (p: PageKB) => [...p.elements, ...p.states.flatMap((s) => s.elements)];
  const own = pages.flatMap((p) => allEls(p).filter((e) => !isShell(e)));
  const interactive = own.filter((e) => e.interactive && e.role !== "generic");
  const verified = interactive.filter((e) => e.verified);
  const stable = verified.filter((e) => e.stability !== "low");
  const fields = interactive.filter((e) => e.field);
  const selects = interactive.filter((e) => /^ant-select/.test(e.widget ?? "") && !e.disabled);
  const selWithOpts = selects.filter((e) => e.options);
  const tables = pages.flatMap((p) => p.tables);
  const apiMap = new Map<string, { method: string; path: string; statuses: Set<number>; queryKeys: Set<string>; bodyKeys: Set<string>; pages: Set<string> }>();
  for (const p of pages)
    for (const a of p.apis) {
      const k = `${a.method} ${a.path}`;
      const e = apiMap.get(k) ?? { method: a.method, path: a.path, statuses: new Set(), queryKeys: new Set(), bodyKeys: new Set(), pages: new Set() };
      a.statuses.forEach((s) => e.statuses.add(s));
      a.queryKeys.forEach((s) => e.queryKeys.add(s));
      a.bodyKeys.forEach((s) => e.bodyKeys.add(s));
      e.pages.add(p.id);
      apiMap.set(k, e);
    }
  const navResolved = nav.filter((n) => n.url || n.expandable).length;
  const unresolved = interactive.filter((e) => !e.verified).length;
  // Items repeated many times in one container (data rows, per-card buttons) cannot have a static locator;
  // they are documented as patterns and reported separately instead of being hidden or counted as failures.
  const repeatedKeys = new Set<string>();
  for (const p of pages) {
    const count = new Map<string, number>();
    for (const e of allEls(p)) {
      if (!e.interactive || e.verified || isShell(e)) continue;
      const k = `${p.id}|${e.role}|${e.container.kind}|${e.container.title ?? ""}`;
      count.set(k, (count.get(k) ?? 0) + 1);
    }
    for (const [k, n] of count) if (n >= 15) repeatedKeys.add(k);
  }
  const isRepeated = (p: PageKB, e: ElementKB) =>
    repeatedKeys.has(`${p.id}|${e.role}|${e.container.kind}|${e.container.title ?? ""}`);
  const gaps: { page: string; route: string; role: string; name: string; container: string; reason: string; positional: string | null }[] = [];
  let repeatedCount = 0;
  for (const p of pages)
    for (const e of allEls(p)) {
      if (!e.interactive || e.verified || isShell(e)) continue;
      if (isRepeated(p, e)) {
        repeatedCount++;
        continue;
      }
      gaps.push({
        page: p.id,
        route: p.route + (p.query ? "?" + p.query : ""),
        role: e.role,
        name: e.name || e.label || e.placeholder || "(no accessible name)",
        container: e.container.kind + (e.container.title ? `:${e.container.title}` : ""),
        reason: e.locator.positional ? `name/role not unique (${e.locator.positional.of} matches)` : e.name ? "no unique selector found" : "no label, placeholder, id or test id",
        positional: e.locator.positional ? codeFor(e) : null,
      });
    }
  const addressable = interactive.length - repeatedCount;
  const metrics = {
    pagesScanned: pages.length,
    pagesPartial: pages.filter((p) => p.status === "partial").length,
    pagesFailed: Object.keys(cp.failed).length,
    pagesSkippedTemplates: Object.keys(cp.skipped).length,
    queueRemaining: cp.queue.length,
    interactiveElements: interactive.length,
    verifiedElements: verified.length,
    stableVerifiedElements: stable.length,
    stableRatePct: pct(stable.length, interactive.length),
    repeatedListItems: repeatedCount,
    addressableElements: addressable,
    stableRateAddressablePct: pct(stable.length, addressable),
    unresolvedInteractive: unresolved,
    needsTestId: gaps.length,
    formFields: fields.length,
    selects: selects.length,
    selectsWithOptionsPct: pct(selWithOpts.length, selects.length),
    dialogsCaptured: pages.reduce((n, p) => n + (p.stats.probes.dialogs ?? 0), 0),
    tabStatesCaptured: pages.reduce((n, p) => n + (p.stats.probes.tabs ?? 0), 0),
    tables: tables.length,
    apiEndpoints: apiMap.size,
    navItems: nav.length,
    navResolvedPct: pct(navResolved, nav.length),
    relogins: cp.relogins,
  };
  const blockers: string[] = [];
  if (cp.queue.length) blockers.push(`scan incomplete: ${cp.queue.length} URL(s) still queued`);
  if (metrics.pagesFailed) blockers.push(`${metrics.pagesFailed} page(s) failed (see coverage.json failed)`);
  if (metrics.stableRateAddressablePct < 90) blockers.push(`only ${metrics.stableRateAddressablePct}% of addressable interactive elements (excluding ${repeatedCount} repeated list items) have a stable verified locator (need >= 90%)`);
  if (metrics.selects && metrics.selectsWithOptionsPct < 80) blockers.push(`dropdown options captured for ${metrics.selectsWithOptionsPct}% of selects (need >= 80%)`);
  if (!pages.length) blockers.push("no pages captured");
  if (cp.status !== "complete") blockers.push(`scan status is "${cp.status}"${cp.stopReason ? ` (${cp.stopReason})` : ""}`);
  if (!cfg.app.seeds.length && pages.length < 2) blockers.push("too few pages captured");
  if (pages.length && !interactive.length) blockers.push("no interactive elements captured at all (pages may not have rendered)");
  if (!nav.length && cfg.probe.navigation) blockers.push("sidebar navigation was not discovered");
  const readiness: Readiness = { verdict: blockers.length ? "NOT_READY" : "READY", blockers, metrics };

  // ---- aggregate files
  const index = {
    schema: "wks-crawler-kb/1",
    scope: cfg.scope,
    baseUrl: cfg.app.baseUrl,
    runId: cp.runId,
    status: cp.status,
    generatedAt: new Date().toISOString(),
    readiness: readiness.verdict,
    pages: pages.map((p) => ({
      id: p.id, title: p.title, route: p.route, query: p.query, redirectedTo: p.redirected ? new URL(p.finalUrl).pathname : null,
      status: p.status, elements: p.stats.elements, verified: p.stats.verified,
      json: `pages/${p.id}.json`, markdown: `pages/${p.id}.md`,
    })),
  };
  await writeAtomic(path.join(dir, "index.json"), JSON.stringify(index, null, 1));
  await writeAtomic(path.join(dir, "navigation.json"), JSON.stringify({ items: nav }, null, 1));
  await writeAtomic(
    path.join(dir, "routes.json"),
    JSON.stringify(
      {
        routes: pages.map((p) => ({ route: p.route, query: p.query, finalPath: new URL(p.finalUrl).pathname })),
        recordTemplates: cp.templates,
        skipped: cp.skipped,
      },
      null,
      1,
    ),
  );
  await writeAtomic(
    path.join(dir, "api-endpoints.json"),
    JSON.stringify(
      [...apiMap.values()].map((a) => ({ ...a, statuses: [...a.statuses], queryKeys: [...a.queryKeys], bodyKeys: [...a.bodyKeys], pages: [...a.pages] })).sort((x, y) => x.path.localeCompare(y.path)),
      null,
      1,
    ),
  );
  const locIndex: Record<string, Record<string, string>> = {};
  for (const p of pages) {
    const m: Record<string, string> = {};
    for (const e of allEls(p)) {
      const code = e.locator.preferred?.code;
      if (code && e.interactive && !isShell(e) && !(e.key in m)) m[e.key] = code;
    }
    locIndex[p.id] = m;
  }
  await writeAtomic(path.join(dir, "locator-index.json"), JSON.stringify(locIndex, null, 1));
  const shellEls = new Map<string, ElementKB>();
  for (const p of pages) for (const e of p.elements) if (isShell(e) && !shellEls.has(e.key)) shellEls.set(e.key, e);
  await writeAtomic(path.join(dir, "shell.json"), JSON.stringify([...shellEls.values()], null, 1));
  await writeAtomic(
    path.join(dir, "auth.json"),
    JSON.stringify(
      {
        loginPath: cfg.auth.loginPath,
        steps: cfg.auth.steps.map((s) => ({ action: s.action, target: s.target, value: s.value ?? null, onlyOnPath: s.onlyOnPath ?? null, optional: s.optional })),
        successMarker: cfg.auth.successMarker,
        loggedOutMarkers: cfg.auth.loggedOutMarkers,
        sessionStorageKeys: cfg.auth.sessionStorageKeys,
        note: "Credentials come from environment variables named in ${env:NAME}. Never commit values.",
      },
      null,
      1,
    ),
  );
  const poDir = path.join(dir, "page-objects");
  await writeAtomic(path.join(poDir, "AppShell.ts"), shellObject(pages));
  const names = new Set<string>();
  for (const p of pages) {
    if (p.route.startsWith(cfg.auth.loginPathPrefixes[0] ?? "/auth/") && !p.elements.length) continue;
    let src = pageObject(p, cfg);
    const cls = /export class (\w+)/.exec(src)![1]!;
    if (names.has(cls)) src = src.replace(new RegExp(`\\b${cls}\\b`, "g"), cls.replace(/Page$/, "") + pascal(p.id).slice(0, 24) + "Page");
    names.add(cls);
    await writeAtomic(path.join(poDir, `${/export class (\w+)/.exec(src)![1]!}.ts`), src);
  }
  const worst = pages
    .map((p) => ({ id: p.id, route: p.route, unverified: allEls(p).filter((e) => e.interactive && !e.verified && !isShell(e)).map((e) => e.key) }))
    .filter((p) => p.unverified.length)
    .sort((a, b) => b.unverified.length - a.unverified.length);
  await writeAtomic(
    path.join(dir, "coverage.json"),
    JSON.stringify({ ...readiness, failed: cp.failed, skipped: cp.skipped, unresolvedByPage: worst }, null, 1),
  );
  await writeAtomic(path.join(dir, "gaps.json"), JSON.stringify(gaps, null, 1));
  await writeAtomic(path.join(dir, "GAPS.md"), gapsMarkdown(gaps, repeatedCount));
  await writeAtomic(path.join(dir, "READINESS.md"), readinessMarkdown(readiness, worst, cp));
  await writeAtomic(path.join(dir, "README.md"), kbReadme(cfg, index, readiness));
  await writeAtomic(path.join(dir, "AI_GUIDE.md"), guide(cfg));
  await writeAtomic(path.join(dir, "current.json"), JSON.stringify({ runId: cp.runId, status: cp.status, readiness: readiness.verdict, generatedAt: index.generatedAt }, null, 1));
  return readiness;
}

function gapsMarkdown(gaps: { page: string; route: string; role: string; name: string; container: string; reason: string }[], repeated: number): string {
  const byRoute = new Map<string, typeof gaps>();
  for (const g of gaps) byRoute.set(g.route, [...(byRoute.get(g.route) ?? []), g]);
  const rows = [...byRoute.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .map(([route, list]) => `## \`${route}\` (${list.length})\n${list.slice(0, 25).map((g) => `- ${g.role} "${g.name}" in ${g.container}: ${g.reason}`).join("\n")}${list.length > 25 ? `\n- … ${list.length - 25} more (see gaps.json)` : ""}`);
  return `# Elements that cannot be automated safely yet

Ask the frontend team to add \`data-testid\` (or a unique accessible name) to these. ${gaps.length} elements. A further ${repeated} items are repeated list/row items (checkbox lists, per-card buttons): automate those by scoping to the row/card text, not by a static locator.

${rows.join("\n\n")}
`;
}

function kbReadme(cfg: CrawlerConfig, index: { generatedAt: string; pages: unknown[] }, r: Readiness): string {
  return `# Knowledge base: ${cfg.scope}

Generated ${index.generatedAt} · ${index.pages.length} pages · readiness **${r.verdict}**. Start with [AI_GUIDE.md](AI_GUIDE.md).

\`\`\`
README.md            this file
AI_GUIDE.md          rules for writing tests from this KB (read first)
READINESS.md         scan status, metrics, blockers
GAPS.md / gaps.json  elements still lacking a stable locator (needs data-testid)
index.json           every page: id, route, status, counts, file links
routes.json          route list, record-page templates, skipped URLs
navigation.json      sidebar menu tree -> route
shell.json           sidebar/header shared by all pages
auth.json            login steps (env var names only)
api-endpoints.json   XHR/fetch endpoints with status + param/body keys
locator-index.json   pageId -> elementKey -> Playwright code (verified only)
pages/<id>.md        compact per-page brief (read this to write a test)
pages/<id>.json      full detail incl. alternative locators, options, states
page-objects/*.ts    generated Playwright page objects
\`\`\`

Lookup recipe: find the route in \`index.json\` -> read \`pages/<id>.md\` -> copy locators from it or from \`page-objects/\` -> wait per "Wait for" line.
`;
}

function readinessMarkdown(r: Readiness, worst: { id: string; unverified: string[] }[], cp: Checkpoint): string {
  const m = r.metrics;
  return `# Readiness for AI test authoring: **${r.verdict}**

Scan status: \`${cp.status}\`${cp.stopReason ? ` (${cp.stopReason})` : ""}

${r.blockers.length ? "## Blockers\n" + r.blockers.map((b) => `- ${b}`).join("\n") : "No blockers."}

## Metrics
${Object.entries(m).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Pages with the most unresolved interactive elements
${worst.slice(0, 20).map((w) => `- \`${w.id}\`: ${w.unverified.length}`).join("\n") || "- none"}
`;
}

function guide(cfg: CrawlerConfig): string {
  return `# How an AI agent should use this knowledge base

Scope: \`${cfg.scope}\` · base URL: ${cfg.app.baseUrl}

## Files
| File | Use |
|---|---|
| \`index.json\` | Start here: every page, route, status, link to its JSON/markdown |
| \`pages/<id>.md\` | Compact per-page brief (fields, buttons, tabs, dialogs, tables, APIs, verified locators). Read this first |
| \`pages/<id>.json\` | Full machine-readable detail incl. alternative locators and state |
| \`locator-index.json\` | \`pageId -> elementKey -> Playwright code\` for verified locators only |
| \`page-objects/*.ts\` | Generated Playwright page objects (verified, non-low-stability locators) |
| \`shell.json\` / \`AppShell.ts\` | Sidebar + header shared by every page |
| \`navigation.json\` | Sidebar menu tree and the route each item opens |
| \`api-endpoints.json\` | XHR/fetch endpoints with status codes and parameter/body **keys** (no values) |
| \`auth.json\` | Login steps (secrets referenced by env var name only) |
| \`READINESS.md\`, \`coverage.json\` | What is and is not covered. Check before trusting a page |

## Rules for writing tests
1. Use only locators from the KB. \`preferred\` is verified (matches exactly one node and that node was the observed element). Prefer stability \`high\`, then \`medium\`. Never use \`low\` or POSITIONAL locators in committed tests; ask for a \`data-testid\` instead.
2. Elements marked **NO UNIQUE LOCATOR** are not safe to automate. Report them as a gap.
3. Wait for readiness before asserting: the app shell (\`${cfg.auth.successMarker}\`), then \`${cfg.limits.spinnerSelector}\` detached, then the GET calls listed under "Wait for" on the page brief.
4. Dialogs/drawers/tabs are listed with the exact opener code. Open them before using their controls. Dialog locators are only unique while the dialog is open.
5. Authenticate once with Playwright \`storageState\` (see \`auth.json\`); do not log in per test. The CRM also keeps the selected organisation in \`sessionStorage\` (${cfg.auth.sessionStorageKeys.join(", ") || "n/a"}); restore it with an init script.
6. Data is shared and real-looking. Create records with a unique prefix (for example \`AUTO-<timestamp>\`) and clean up only records you created. Never run destructive actions against pre-existing data.
7. Dropdown option labels were sampled at scan time (PII masked). \`options(N+)\` means the list was longer than the sampling cap or lazily loaded.
8. Dynamic text (counts, dates, record names) is intentionally not used as a locator key.
`;
}

