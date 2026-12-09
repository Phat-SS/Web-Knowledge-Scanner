// Merge super-admin/deep/*.json into compact, test-authoring oriented atlas files:
//   published/atlas/deep-scan.json      per-page test model (locators, forms, tables, tabs, dialogs, readiness)
//   published/atlas/deep-scan-api.json  API catalogue (endpoint -> pages, params, statuses)
// Usage: node scripts/merge-deep-scan.mjs
import fs from 'node:fs';
import path from 'node:path';

const deepDir = 'knowledge/siliconstack-dev-adelaide/super-admin/deep';
const atlasDir = 'knowledge/siliconstack-dev-adelaide/published/atlas';
const files = fs.readdirSync(deepDir).filter((f) => f.endsWith('.json') && !f.startsWith('_')).sort();
const raw = files.map((f) => ({ file: f, ...JSON.parse(fs.readFileSync(path.join(deepDir, f), 'utf8')) }));

// Endpoints present on (nearly) every page are shell traffic, not page readiness signals.
const hits = new Map();
for (const r of raw) for (const a of new Set((r.apiCalls ?? []).map((x) => x.method + ' ' + x.path))) hits.set(a, (hits.get(a) ?? 0) + 1);
const shellThreshold = Math.max(3, Math.floor(raw.length * 0.6));
const shell = new Set([...hits].filter(([, n]) => n >= shellThreshold).map(([k]) => k));

const loc = (x) => x.bestLocator ?? null;
const field = (i) => ({
  label: i.label ?? null, tag: i.tag, type: i.type ?? i.kind ?? null, role: i.role ?? null, required: !!i.required, disabled: !!i.disabled,
  placeholder: i.placeholder ?? null, maxLength: i.maxLength ?? null, locator: loc(i), candidates: i.locators ?? [],
});
const button = (b) => ({ text: b.text, icon: b.icon || null, primary: !!b.primary, danger: !!b.danger, disabled: !!b.disabled, href: b.href ?? null, locator: loc(b) });
const content = (c) => !c ? null : {
  headings: c.headings, fields: [...c.inputs.map(field)],
  formItems: c.formItems.map((f) => ({ label: f.label, kind: f.kind, required: f.required, placeholder: f.placeholder, maxLength: f.maxLength, disabled: f.disabled, help: f.help, locator: loc(f), candidates: f.locators ?? [] })),
  buttons: c.buttons.map(button), tables: c.tables, empty: c.empty, pagination: !!c.pagination,
};
const apiOf = (a) => ({ method: a.method, path: a.path, statuses: a.statuses, queryKeys: a.queryKeys, bodyKeys: a.bodyKeys, responseKeys: a.responseKeys });

const catalog = new Map();
const pages = raw.map((r) => {
  const api = (r.apiCalls ?? []).filter((a) => !shell.has(a.method + ' ' + a.path));
  for (const a of r.apiCalls ?? []) {
    const k = a.method + ' ' + a.path;
    const e = catalog.get(k) ?? { method: a.method, path: a.path, shell: shell.has(k), statuses: [], queryKeys: [], bodyKeys: [], responseKeys: [], pages: [] };
    for (const [f, v] of [['statuses', a.statuses], ['queryKeys', a.queryKeys], ['bodyKeys', a.bodyKeys], ['responseKeys', a.responseKeys]]) for (const x of v) if (!e[f].includes(x)) e[f].push(x);
    if (!e.pages.includes(r.route)) e.pages.push(r.route);
    catalog.set(k, e);
  }
  const m = r.main;
  return {
    route: r.route, query: r.query || '', requested: r.requested, finalUrl: r.finalUrl, redirected: !!r.redirected, status: r.status ?? null, error: r.error ?? null,
    title: m?.headings?.[0] ?? r.title ?? null, loadMs: r.loadMs ?? null, scannedAt: r.scannedAt,
    // Wait for these (or for the spinner to vanish) before asserting on page content.
    readiness: { pageApis: api.filter((a) => a.method === 'GET').map((a) => a.path), spinnerSelector: '.ant-spin-spinning', note: 'Micro-frontend: shell renders first, content arrives later. Wait for pageApis and spinner detach.' },
    headings: m?.headings ?? [], tabs: (m?.tabs ?? []).map((t) => ({ text: t.text, selected: t.selected, disabled: t.disabled, locator: loc(t) })),
    ...(m ? content(m) : {}),
    tabContents: (r.tabs ?? []).map((t) => ({ tab: t.tab, url: t.url ?? null, error: t.error ?? null, ...(t.content ? content(t.content) : {}), apis: (t.apiCalls ?? []).filter((a) => !shell.has(a.method + ' ' + a.path)).map(apiOf) })),
    dialogs: (r.dialogs ?? []).map((d) => ({ trigger: d.trigger, type: d.type, title: d.title ?? null, destination: d.destination ?? null, error: d.error ?? null, ...(d.content ? content(d.content) : {}), emptySubmit: d.emptySubmit ? { button: d.emptySubmit.button, errors: d.emptySubmit.errors, apis: d.emptySubmit.apiCalls.map(apiOf) } : null })),
    apis: api.map(apiOf),
  };
});

// Quality stats across everything with a locator slot.
const slots = [];
for (const p of pages) {
  const add = (arr) => (arr ?? []).forEach((x) => slots.push(x));
  add(p.fields); add(p.buttons); add(p.tabs); add(p.formItems);
  p.tabContents.forEach((t) => { add(t.fields); add(t.buttons); add(t.formItems); });
  p.dialogs.forEach((d) => { add(d.fields); add(d.buttons); add(d.formItems); });
}
const withLoc = slots.filter((s) => s.locator).length;
const byStrategy = {};
for (const s of slots) if (s.locator) byStrategy[s.locator.strategy] = (byStrategy[s.locator.strategy] ?? 0) + 1;
const stats = {
  pages: pages.length, errors: pages.filter((p) => p.error).length, redirected: pages.filter((p) => p.redirected).length,
  pagesWithFields: pages.filter((p) => p.fields?.length).length, pagesWithTables: pages.filter((p) => p.tables?.length).length,
  dialogs: pages.reduce((n, p) => n + p.dialogs.length, 0), emptySubmitWithErrors: pages.reduce((n, p) => n + p.dialogs.filter((d) => d.emptySubmit?.errors?.length).length, 0),
  elementsRanked: slots.length, elementsWithUniqueLocator: withLoc, uniqueLocatorRate: slots.length ? +(withLoc / slots.length).toFixed(3) : 0, uniqueLocatorByStrategy: byStrategy,
  apiEndpoints: catalog.size, shellEndpoints: shell.size,
};

const generatedAt = new Date().toISOString();
fs.writeFileSync(path.join(atlasDir, 'deep-scan.json'), JSON.stringify({
  generatedAt, source: 'scripts/deep-scan.mjs (native network, Administration account, Adelaide Mini Garage)', stats,
  usage: [
    'locator.strategy testid|id|name-attr|aria-label|placeholder|role-button-name|role-button-name-contains|role-tab-name|label maps to Playwright: [data-testid]/[id]/[name]/[aria-label]/getByPlaceholder/getByRole(button,{name,exact})/getByRole(button,{name})/getByRole(tab,{name,exact})/getByLabel. locator=null means no unique stable locator was found; do not use positional CSS.',
    'readiness.pageApis lists GET calls specific to the page; wait for them (waitForResponse) and for .ant-spin-spinning to detach before asserting.',
    'dialogs[].emptySubmit.errors holds client-side validation messages from clicking the primary button with an empty form.',
  ], shellApis: [...shell].sort(), pages,
}, null, 1));
fs.writeFileSync(path.join(atlasDir, 'deep-scan-api.json'), JSON.stringify({ generatedAt, endpoints: [...catalog.values()].sort((a, b) => a.path.localeCompare(b.path)) }, null, 1));
console.log(JSON.stringify(stats, null, 1));
