// Deep scan of the Adelaide CRM in native network mode (no request blocking).
// Collects per-page forms (required/type/placeholder), tables, tabs, API calls,
// stable locator candidates, and validation messages from empty "Save" clicks.
// Never sends messages and never deletes: Delete/Send/Remove style buttons are skipped.
// Usage (PowerShell, from wks-phase1-plan): node scripts/deep-scan.mjs [--only substr] [--limit n] [--force]
import fs from 'node:fs';
import path from 'node:path';
import { loadConfig } from '../dist/config.js';
import { openBrowser } from '../dist/browser.js';

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i < 0 ? null : args[i + 1] ?? true; };
const idsMode = args.includes('--ids');
const only = opt('--only'), limit = Number(opt('--limit') || 0), force = args.includes('--force');

const origin = 'https://crm.siliconstack.com.au';
const outDir = 'knowledge/siliconstack-dev-adelaide/super-admin/deep';
fs.mkdirSync(outDir, { recursive: true });
const groups = JSON.parse(fs.readFileSync('knowledge/siliconstack-dev-adelaide/published/atlas/page-groups.json', 'utf8'));

const targets = [];
for (const p of groups.pages) {
  if (p.route.startsWith('/auth/') || p.route.includes('{')) continue;
  const variants = p.variants?.length ? p.variants : [{ query: '' }];
  for (const v of variants) targets.push({ route: p.route, query: v.query || '', template: false });
}
const idTemplates = groups.pages.map((p) => p.route).filter((r) => r.includes('{'));
const slug = (t) => (t.route + (t.query ? '__' + t.query : '')).replace(/^\//, '').replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 120) || 'root';

const settings = await loadConfig('config/scanner.local.yaml');
settings.config.browser.networkMode = 'native';
settings.config.browser.headless = true;
const run = await openBrowser(settings, 'reuse');
const { page, ctx } = run;
page.setDefaultTimeout(8000);
page.on('dialog', (d) => d.dismiss().catch(() => {}));

const templ = (u) => {
  try {
    const x = new URL(u);
    return x.pathname.replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '{uuid}').replace(/\/\d+(?=\/|$)/g, '/{n}');
  } catch { return u; }
};
let apiCalls = new Map();
page.on('response', async (res) => {
  const req = res.request();
  if (!['fetch', 'xhr'].includes(req.resourceType())) return;
  const u = new URL(res.url());
  if (u.origin === origin && !u.pathname.startsWith('/api') && u.origin === new URL(page.url() || origin).origin && !/json/.test(res.headers()['content-type'] || '')) return;
  const key = req.method() + ' ' + templ(res.url());
  const e = apiCalls.get(key) || { method: req.method(), host: u.host, path: templ(res.url()), statuses: [], queryKeys: [], bodyKeys: [], responseKeys: [], count: 0 };
  e.count++;
  if (!e.statuses.includes(res.status())) e.statuses.push(res.status());
  for (const k of u.searchParams.keys()) if (!e.queryKeys.includes(k)) e.queryKeys.push(k);
  try {
    const b = req.postDataJSON?.();
    if (b && typeof b === 'object') for (const k of Object.keys(b)) if (!e.bodyKeys.includes(k)) e.bodyKeys.push(k);
  } catch {}
  try {
    if (/json/.test(res.headers()['content-type'] || '')) {
      const j = await res.json();
      const top = Array.isArray(j) ? j[0] : j;
      if (top && typeof top === 'object') for (const k of Object.keys(top).slice(0, 25)) if (!e.responseKeys.includes(k)) e.responseKeys.push(k);
    }
  } catch {}
  apiCalls.set(key, e);
});

// ---- in-page extraction -----------------------------------------------------
const extract = (rootSel) => page.evaluate((rootSel) => {
  const root = rootSel ? document.querySelector(rootSel) : document.body;
  const inDialog = !!rootSel;
  if (!root) return null;
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && (inDialog || (r.left >= 60 && r.top >= 60)); };
  const txt = (e) => (e?.innerText || '').replace(/\s+/g, ' ').trim();
  const attrs = (e) => ({ id: e.id || null, testid: e.getAttribute('data-testid') || e.getAttribute('data-test') || e.getAttribute('data-cy') || null, name: e.getAttribute('name') || null, ariaLabel: e.getAttribute('aria-label') || null });
  const out = { headings: [], tabs: [], buttons: [], formItems: [], tables: [], links: [], empty: !!root.querySelector('.ant-empty'), spinner: !!root.querySelector('.ant-spin') };
  out.headings = [...root.querySelectorAll('h1,h2,h3,h4,[class*=title i],[class*=heading i],.ant-page-header-heading-title,.ant-card-head-title')].filter(vis).map(txt).filter((x) => x && x.length < 80).filter((x, i, a) => a.indexOf(x) === i).slice(0, 25);
  out.tabs = [...root.querySelectorAll('[role=tab]')].filter(vis).map((t) => ({ text: txt(t), selected: t.getAttribute('aria-selected') === 'true', disabled: t.getAttribute('aria-disabled') === 'true', ...attrs(t) }));
  out.buttons = [...root.querySelectorAll('button,[role=button],a.ant-btn')].filter(vis).slice(0, 120).map((b) => ({ text: txt(b), type: b.getAttribute('type'), disabled: b.disabled || b.getAttribute('aria-disabled') === 'true', primary: b.classList.contains('ant-btn-primary'), danger: b.classList.contains('ant-btn-dangerous'), icon: [...b.querySelectorAll('[role=img]')].map((i) => i.getAttribute('aria-label')).filter(Boolean).join(','), href: b.getAttribute('href'), ...attrs(b) }));
  out.formItems = [...root.querySelectorAll('.ant-form-item')].filter(vis).map((fi) => {
    const label = fi.querySelector('.ant-form-item-label label');
    const ctl = fi.querySelector('input:not([type=hidden]),textarea,.ant-select,.ant-picker,.ant-switch,.ant-radio-group,.ant-checkbox-group,.ant-upload,.ant-input-number,.ant-slider');
    let kind = 'unknown';
    if (ctl) {
      if (ctl.matches('textarea')) kind = 'textarea';
      else if (ctl.matches('.ant-select')) kind = ctl.classList.contains('ant-select-multiple') ? 'multiselect' : 'select';
      else if (ctl.matches('.ant-picker')) kind = ctl.classList.contains('ant-picker-range') ? 'daterange' : 'datepicker';
      else if (ctl.matches('.ant-switch')) kind = 'switch';
      else if (ctl.matches('.ant-radio-group')) kind = 'radio';
      else if (ctl.matches('.ant-checkbox-group')) kind = 'checkboxgroup';
      else if (ctl.matches('.ant-upload')) kind = 'upload';
      else if (ctl.matches('.ant-input-number')) kind = 'number';
      else if (ctl.matches('input')) kind = ctl.type || 'text';
    }
    const inp = fi.querySelector('input:not([type=hidden]),textarea');
    return {
      label: txt(label).replace(/\s*\*$/, ''), forId: label?.getAttribute('for') || null,
      required: !!fi.querySelector('.ant-form-item-required') || fi.classList.contains('ant-form-item-required'),
      kind, placeholder: inp?.getAttribute('placeholder') || fi.querySelector('.ant-select-selection-placeholder')?.textContent || null,
      maxLength: inp?.getAttribute('maxlength') || null, disabled: !!(inp?.disabled || fi.querySelector('.ant-select-disabled,.ant-picker-disabled,.ant-input-disabled')),
      value: inp && inp.type !== 'password' && txt(fi.querySelector('.ant-form-item-control')) === '' ? undefined : undefined,
      help: txt(fi.querySelector('.ant-form-item-extra')) || null, inputAttrs: inp ? attrs(inp) : null,
      error: txt(fi.querySelector('.ant-form-item-explain-error')) || null,
    };
  });
  out.tables = [...root.querySelectorAll('.ant-table')].filter(vis).map((t) => {
    const heads = [...t.querySelectorAll('thead th')].map((h) => txt(h)).filter((x) => x !== undefined);
    const rows = t.querySelectorAll('tbody tr.ant-table-row');
    const first = rows[0];
    return { headers: heads, rowCount: rows.length, sortable: [...t.querySelectorAll('thead th.ant-table-column-has-sorters')].map(txt),
      rowActions: first ? [...first.querySelectorAll('button,a,[role=img]')].map((a) => ({ tag: a.tagName.toLowerCase(), text: txt(a), aria: a.getAttribute('aria-label'), icon: a.querySelector?.('[role=img]')?.getAttribute('aria-label') || null, href: a.getAttribute('href') })).slice(0, 12) : [],
      pagination: !!t.closest('.ant-spin-container,div')?.parentElement?.querySelector('.ant-pagination'), filterIcons: t.querySelectorAll('.ant-table-filter-trigger').length };
  });
  const labelFor = (e) => {
    if (e.id) { const l = document.querySelector('label[for="' + CSS.escape(e.id) + '"]'); if (l) return txt(l); }
    const fi = e.closest('.ant-form-item'); const fl = fi?.querySelector('.ant-form-item-label label'); if (fl) return txt(fl);
    const wrap = e.closest('label'); if (wrap) return txt(wrap);
    let n = e.closest('.ant-select,.ant-picker,.ant-input-affix-wrapper') || e;
    for (let i = 0; i < 3 && n; i++) { const prev = n.previousElementSibling; if (prev && txt(prev) && txt(prev).length < 60) return txt(prev); n = n.parentElement; }
    return null;
  };
  out.inputs = [...root.querySelectorAll('input:not([type=hidden]):not([type=search][role=combobox]),textarea,[role=combobox],select')].filter((e) => vis(e) || e.closest('.ant-select,.ant-picker,.ant-upload')).filter((e, i, a) => a.indexOf(e) === i).slice(0, 150).map((e) => ({
    tag: e.tagName.toLowerCase(), type: e.getAttribute('type'), role: e.getAttribute('role'), label: labelFor(e), placeholder: e.getAttribute('placeholder') || e.closest('.ant-select')?.querySelector('.ant-select-selection-placeholder')?.textContent || null,
    required: e.required || e.getAttribute('aria-required') === 'true' || !!e.closest('.ant-form-item')?.querySelector('.ant-form-item-required'),
    disabled: e.disabled || e.getAttribute('aria-disabled') === 'true', maxLength: e.getAttribute('maxlength'), pattern: e.getAttribute('pattern'), min: e.getAttribute('min'), max: e.getAttribute('max'), autocomplete: e.getAttribute('autocomplete'),
    selected: e.closest('.ant-select')?.querySelector('.ant-select-selection-item')?.getAttribute('title') ? 'has-value' : null, ...attrs(e),
  }));
  out.links = [...root.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => h && h.startsWith('/')).slice(0, 80);
  out.pagination = !!root.querySelector('.ant-pagination');
  out.alerts = [...root.querySelectorAll('.ant-alert,.ant-message-notice,.ant-notification-notice')].filter(vis).map(txt);
  return out;
}, rootSel);

// Which candidate locator is unique on the page?
async function rankLocators(items) {
  for (const it of items) {
    const c = [];
    const esc = (v) => String(v).replace(/"/g, '\\"');
    if (it.testid) c.push({ strategy: 'testid', value: it.testid, q: `[data-testid="${esc(it.testid)}"]` });
    for (const id of [it.id, it.forId, it.inputAttrs?.id]) if (id) c.push({ strategy: 'id', value: id, q: `[id="${esc(id)}"]` });
    if (it.name) c.push({ strategy: 'name-attr', value: it.name, q: `[name="${esc(it.name)}"]` });
    if (it.ariaLabel) c.push({ strategy: 'aria-label', value: it.ariaLabel, q: `[aria-label="${esc(it.ariaLabel)}"]` });
    if (it.placeholder) c.push({ strategy: 'placeholder', value: it.placeholder, fn: () => page.getByPlaceholder(it.placeholder, { exact: true }) });
    if (it.text && it.text.length < 60 && !it.role) c.push({ strategy: 'role-button-name', value: it.text, fn: () => page.getByRole('button', { name: it.text, exact: true }) });
    if (it.text && it.text.length < 60 && !it.role) c.push({ strategy: 'role-button-name-contains', value: it.text, fn: () => page.getByRole('button', { name: it.text }) });
    if (it.role === 'tab' || (it.selected !== undefined && it.text && it.disabled !== undefined && !it.type && it.href === undefined)) c.push({ strategy: 'role-tab-name', value: it.text, fn: () => page.getByRole('tab', { name: it.text, exact: true }) });
    const lab = it.label || (it.forId ? null : null);
    if (lab) c.push({ strategy: 'label', value: lab, fn: () => page.getByLabel(lab, { exact: true }) });
    for (const x of c) {
      try { x.count = x.fn ? await x.fn().count() : await page.locator(x.q).count(); } catch { x.count = -1; }
    }
    const good = c.filter((x) => x.count === 1);
    it.locators = c.map(({ q, fn, ...r }) => r);
    it.bestLocator = good[0] ? { strategy: good[0].strategy, value: good[0].value } : null;
  }
}

async function settle() {
  await page.waitForLoadState('domcontentloaded').catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 6000 }).catch(() => {});
  // The CRM is a micro-frontend: the shell renders first, page content arrives later.
  // Wait until the DOM size is stable for 1.5s and no spinner is active (max 20s).
  const deadline = Date.now() + 20000;
  let last = -1, stableSince = Date.now();
  await page.waitForTimeout(1500);
  while (Date.now() < deadline) {
    const n = await page.evaluate(() => document.querySelectorAll('*').length + (document.querySelector('.ant-spin-spinning') ? 100000 : 0)).catch(() => -1);
    if (n !== last) { last = n; stableSince = Date.now(); }
    else if (Date.now() - stableSince >= 1500 && n < 100000) break;
    await page.waitForTimeout(300);
  }
}

const SKIP_CLICK = /delete|remove|send|publish|approve|reject|logout|sign out|archive|deactivate|disconnect|unlink|clear all|export|download/i;
const OPEN_CLICK = /^(\+\s*)?(add|create|new|setup|set up|invite|import|upload)\b/i;

async function scanDialogs(result) {
  const dialogs = [];
  const btns = result.main?.buttons?.filter((b) => b.text && OPEN_CLICK.test(b.text) && !SKIP_CLICK.test(b.text) && !b.disabled).slice(0, 4) ?? [];
  for (const b of btns) {
    const before = page.url();
    try {
      await page.getByRole('button', { name: b.text, exact: true }).first().click({ timeout: 4000 });
      await page.waitForTimeout(1200);
      const hasDlg = await page.locator('.ant-modal:visible,.ant-drawer-open').count();
      if (page.url() !== before && !hasDlg) {
        dialogs.push({ trigger: b.text, type: 'navigation', destination: new URL(page.url()).pathname + new URL(page.url()).search });
        await page.goBack().catch(() => {}); await settle();
        continue;
      }
      if (!hasDlg) { dialogs.push({ trigger: b.text, type: 'none' }); continue; }
      const sel = (await page.locator('.ant-modal:visible').count()) ? '.ant-modal:visible' : '.ant-drawer-open';
      const d = { trigger: b.text, type: sel.includes('modal') ? 'modal' : 'drawer', title: (await page.locator(`${sel} .ant-modal-title,${sel} .ant-drawer-title`).first().innerText().catch(() => '')).trim() };
      d.content = await extract(sel.replace(':visible', ''));
      if (d.content) await rankLocators([...d.content.formItems, ...d.content.inputs, ...d.content.buttons]);
      // Click the primary action with an empty form to capture client-side validation only.
      const primary = page.locator(`${sel} .ant-btn-primary:visible`).last();
      if (await primary.count()) {
        const label = (await primary.innerText().catch(() => '')).trim();
        if (/save|submit|create|add|ok|next|confirm|continue/i.test(label) && !SKIP_CLICK.test(label)) {
          apiCalls = new Map(); // isolate API calls caused by this click
          await primary.click({ timeout: 3000 }).catch(() => {});
          await page.waitForTimeout(1200);
          d.emptySubmit = { button: label, errors: await page.locator(`${sel} .ant-form-item-explain-error`).allInnerTexts().catch(() => []), apiCalls: [...apiCalls.values()] };
        }
      }
      dialogs.push(d);
      await page.keyboard.press('Escape').catch(() => {});
      await page.waitForTimeout(500);
      if (await page.locator('.ant-modal:visible,.ant-drawer-open').count()) {
        await page.locator('.ant-modal-close:visible,.ant-drawer-close:visible').first().click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(400);
      }
    } catch (e) { dialogs.push({ trigger: b.text, type: 'error', error: String(e.message).split('\n')[0] }); }
    if (new URL(page.url()).pathname !== new URL(before).pathname) { await page.goto(before, { waitUntil: 'domcontentloaded' }).catch(() => {}); await settle(); }
  }
  return dialogs;
}

async function scanTabs(result) {
  const tabs = result.main?.tabs ?? [];
  const out = [];
  for (const t of tabs.filter((t) => !t.selected && !t.disabled && t.text).slice(0, 8)) {
    try {
      apiCalls = new Map();
      await page.getByRole('tab', { name: t.text, exact: true }).first().click({ timeout: 3000 });
      await settle();
      const c = await extract(null);
      if (c) await rankLocators([...c.formItems, ...c.inputs, ...c.buttons]);
      out.push({ tab: t.text, url: new URL(page.url()).pathname + new URL(page.url()).search, content: c, apiCalls: [...apiCalls.values()] });
    } catch (e) { out.push({ tab: t.text, error: String(e.message).split('\n')[0] }); }
  }
  return out;
}

async function scan(t) {
  const url = t.url ?? origin + t.route + (t.query ? '?' + t.query : '');
  apiCalls = new Map();
  const started = Date.now();
  const r = { requested: url, scannedAt: new Date().toISOString() };
  try {
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
    r.status = resp?.status() ?? null;
    await settle();
    r.finalUrl = new URL(page.url()).pathname + new URL(page.url()).search;
    r.redirected = new URL(page.url()).pathname !== t.route;
    r.loadMs = Date.now() - started;
    r.title = await page.title();
    r.main = await extract(null);
    if (r.main) await rankLocators([...r.main.formItems, ...r.main.inputs, ...r.main.buttons, ...r.main.tabs]);
    r.apiCalls = [...apiCalls.values()];
    r.tabs = await scanTabs(r);
    r.dialogs = await scanDialogs(r);
  } catch (e) { r.error = String(e.message).split('\n')[0]; }
  return r;
}


// ---- {id} routes: resolve real ids from list pages, then scan each template ----
const escapeRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
async function resolveIdTargets() {
  const known = new Map(); // prefix -> id value
  const rx = (tpl) => new RegExp('^' + tpl.split('{id}').map(escapeRe).join('([^/?#]+)') + '(?:[?#].*)?$');
  const links = new Set();
  const addLinks = (arr) => (arr || []).forEach((l) => links.add(l));
  for (const f of fs.readdirSync(outDir)) {
    const r = JSON.parse(fs.readFileSync(path.join(outDir, f), 'utf8'));
    addLinks(r.main?.links); r.tabs?.forEach((t) => addLinks(t.content?.links)); r.dialogs?.forEach((d) => addLinks(d.content?.links));
  }
  const parents = new Set();
  for (const tpl of idTemplates) {
    let segs = tpl.split('{id}')[0].split('/').filter(Boolean);
    while (segs.length) { parents.add('/' + segs.join('/')); segs.pop(); }
  }
  const pageRoutes = new Set(groups.pages.map((p) => p.route));
  for (const par of [...parents].filter((x) => pageRoutes.has(x) && !x.includes('{'))) {
    try {
      await page.goto(origin + par, { waitUntil: 'domcontentloaded', timeout: 20000 }); await settle();
      let got = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => h && h.startsWith('/')));
      if (!got.some((h) => h.startsWith(par + '/'))) {
        const sb = page.getByRole('button', { name: /search/i }).first();
        if (await sb.count()) { await sb.click({ timeout: 3000 }).catch(() => {}); await settle(); }
        got = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => h && h.startsWith('/')));
      }
      addLinks(got);
    } catch {}
  }
  const targets = [], unresolved = [];
  for (const tpl of idTemplates) {
    if (tpl.includes('{route}')) continue;
    const prefix = tpl.split('{id}')[0];
    let idv = known.get(prefix);
    if (!idv) {
      for (const l of links) { const m = rx(tpl).exec(l); if (m && m[1] && !['add', 'create'].includes(m[1])) { idv = m[1]; break; } }
            if (!idv) for (const l of links) { const m = l.match(new RegExp('^' + escapeRe(prefix) + '([^/?#]+)')); if (m && !['add', 'create'].includes(m[1])) { idv = m[1]; break; } }
    }
    if (!idv) { unresolved.push(tpl); continue; }
    known.set(prefix, idv);
    targets.push({ route: tpl, query: '', url: origin + tpl.replace('{id}', idv), template: true });
  }
  return { targets, unresolved };
}

let done = 0, failed = 0;
let unresolvedIds = [];
if (idsMode) { const r = await resolveIdTargets(); targets.length = 0; targets.push(...r.targets); unresolvedIds = r.unresolved; console.log('ID targets', targets.length, 'unresolved', unresolvedIds); }
const list = targets.filter((t) => !only || (t.route + t.query).includes(only));
for (const t of list) {
  if (limit && done >= limit) break;
  const file = path.join(outDir, slug(t) + '.json');
  if (!force && fs.existsSync(file)) continue;
  const r = await scan(t);
  if (/\/auth\/login/.test(r.finalUrl || '')) { console.log('SESSION_EXPIRED at', t.route); break; }
  fs.writeFileSync(file, JSON.stringify({ route: t.route, query: t.query, ...r }, null, 1));
  done++; if (r.error) failed++;
  console.log(`${done}/${list.length} ${t.route}${t.query ? '?' + t.query : ''} ${r.error ? 'ERR ' + r.error : 'ok forms=' + (r.main?.formItems.length ?? 0) + ' tables=' + (r.main?.tables.length ?? 0) + ' api=' + (r.apiCalls?.length ?? 0) + ' dlg=' + (r.dialogs?.length ?? 0)}`);
}
if (idsMode) fs.writeFileSync(path.join(outDir, '_id-unresolved.json'), JSON.stringify(unresolvedIds, null, 1));
console.log('DONE', { scanned: done, failed });
await run.close();
