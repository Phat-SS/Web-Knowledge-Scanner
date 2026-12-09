import fs from 'node:fs/promises';
import { loadConfig, hash } from '../dist/config.js';
import { openBrowser } from '../dist/browser.js';
import { visitProtected, checkPage } from '../dist/auth.js';
import { locate } from '../dist/locate.js';
import { ready, verify } from '../dist/capture.js';
import { inventory, inspectNode, structuralFallback } from '../dist/extract.js';
import { journal } from '../dist/journal.js';
import { clean, routeUrl } from '../dist/policy.js';
import { atomic } from '../dist/files.js';
import { configureCrmApi, allowCrmRead, apiOrigin } from './crm-api.mjs';

const atlas = 'knowledge/siliconstack-dev-adelaide/published/atlas';
const evidence = JSON.parse(await fs.readFile(atlas + '/pilot-gap-scan.json', 'utf8'));
const s = await loadConfig('config/scanner.local.yaml');
const c = s.config;
const origin = 'https://crm.siliconstack.com.au';
if (new URL(c.auth.checkUrl).origin !== origin || c.application.accountAlias !== 'adelaide-mini-garage-pilot') throw Error('Wrong scope');
configureCrmApi(c);
s.allowApiRead = allowCrmRead;
c.browser.headless = true;
const db = await journal(s.privateRoot);
let baseline;
try { baseline = db.get(evidence.runId); } finally { db.close(); }
const stable = v => typeof v === 'string' && /^[a-zA-Z_][\w-]{0,70}$/.test(v) && !/[a-f\d]{8,}|\d{4,}/i.test(v);
const scope = {frameChain: [], containerChain: []};

function menuSelectors(el) {
  const candidates = [];
  const icon = n => n && [...n.classList].find(x => /^anticon-[a-z-]{1,45}$/.test(x));
  if (icon(el)) {
    for (const parent of ['header','aside','.ant-calendar-picker','button','a','h3']) {
      if (el.closest(parent)) candidates.push(parent + ' .' + icon(el));
    }
  }
  if (el.matches('header [role=separator]')) {
    for (const [sibling, after] of [[el.nextElementSibling,true],[el.previousElementSibling,false]]) {
      const match = sibling?.querySelector('span.anticon');
      const cls = icon(match);
      if (!cls) continue;
      const anchor = sibling.localName + ':has(.' + cls + ')';
      candidates.push(after ? 'header [role=separator]:has(+ ' + anchor + ')' : 'header ' + anchor + ' + [role=separator]');
    }
  }
  const item = el.closest('li[role=menuitem]');
  const name = item?.firstElementChild?.textContent?.trim();
  if (/^(Dashboard|Customers?|Lead Management|Marketing|Reports?|Settings|Communication Hub|Call Centre|Teleservice|Opportunities|Automation[s]?|Management)$/i.test(name ?? '')) {
    const root = 'li[role=menuitem]:has(:text-is(' + JSON.stringify(name) + '))';
    candidates.push(el === item ? root : root + ' ' + el.localName);
  }
  return candidates;
}
// Only the two dashboard states in the baseline have a reviewed dropdown action.
async function inspectDashboardOptions(page, target, state) {
  if (new URL(target).pathname !== '/dashboard') return;
  const components = state.components.filter(x => x.type === 'dropdown' && x.coverage === 'partial');
  if (components.length !== 1) return {status:'ambiguous_component'};
  const e = state.elements.find(item => item.elementId === components[0].elementId);
  const selector = e?.locators.find(l => l.id === e.preferredLocatorId && l.status === 'VERIFIED');
  if (!selector || e.role !== 'combobox' || e.scope.containerChain.length || e.scope.frameChain.length) return {status:'unverified_control'};
  let liveSelector = selector;
  let control = locate(page, selector);
  if (await control.count() !== 1) {
    liveSelector = {strategy:'css',value:'input[role="combobox"][aria-expanded="false"]'};
    control = locate(page, liveSelector);
    if (await control.count() !== 1) return {status:'control_changed'};
  }
  const handle = await control.elementHandle();
  if (!handle) return {status:'control_changed'};
  try {
    if (!(await verify(page,liveSelector,handle)).identityMatch ||
        !await handle.evaluate(el=>el.matches('input[role=combobox][aria-expanded=false]'))) return {status:'control_changed'};
    await checkPage(page,s);
    if (routeUrl(c,page.url()) !== target) throw Error('View changed');
    if (!await handle.isVisible() || !await handle.isEnabled()) return {status:'control_unavailable'};
    await handle.click({timeout:3000});
    try {
      await page.waitForFunction(el=>el.isConnected && el.getAttribute('aria-expanded') === 'true',handle,{timeout:3000});
      const optionCount = await handle.evaluate(el=>{
        const id = el.getAttribute('aria-controls') || el.getAttribute('aria-owns');
        const list = id && document.getElementById(id);
        return list ? list.querySelectorAll('[role=option]').length : null;
      });
      return {status:'expanded', renderedOptions:optionCount, verifiedControl:liveSelector.value};
    } finally {
      if (routeUrl(c,page.url()) !== target) throw Error('View changed');
      await checkPage(page,s);
      await handle.press('Escape');
      await page.waitForFunction(el=>el.isConnected && el.getAttribute('aria-expanded') === 'false',handle,{timeout:3000});
    }
  } finally {await handle.dispose();}
}

const run = await openBrowser(s, 'reuse');
const optionsOnly = process.argv.includes('--dashboard-options');
const prior = optionsOnly ? JSON.parse(await fs.readFile(atlas+'/partial-components.json','utf8')) : undefined;
if (prior && prior.baselineRunId !== evidence.runId) throw Error('Wrong component baseline');
const results = prior?.entries ?? [];
try {
  for (const entry of evidence.entries) {
    if (optionsOnly && !entry.resolved.startsWith('/dashboard?')) continue;
    const old = baseline.progress.captures.find(x => x.state.stateId === entry.stateId);
    const target = routeUrl(c, new URL(entry.resolved, origin).href);
    if (!old || !target || old.url !== target) throw Error('Baseline mismatch');
    const groups = new Map();
    for (const e of old.state.elements) {
      const key = e.attributes.legacyElementKey ?? e.elementId.split('.').at(-1);
      const group = groups.get(key) ?? [];
      group.push(e);
      groups.set(key, group);
    }
    // Isolate responses and late background activity between pages.
    const page = await run.ctx.newPage();
    try {
      const reads = new Set();
      page.on('response', res => {
        const u = new URL(res.url());
        if (res.ok() && u.origin === apiOrigin && /^\/(core|vehicle|marketing|lms)\/(common\/[a-z-]+|query-preset|user-preset)$/.test(u.pathname)) reads.add(u.pathname);
        if (res.ok() && u.origin === apiOrigin && u.pathname === '/report/report-list/execution') reads.add(u.pathname);
      });
      await visitProtected(page, s, target);
      await page.waitForLoadState('networkidle', {timeout: 8000}).catch(()=>{});
      await ready(page, c);
      if (routeUrl(c, page.url()) !== target) throw Error('View changed');
      if (optionsOnly) {
        const previous = results.find(x => x.stateId === entry.stateId);
        previous.dashboardOptions = await inspectDashboardOptions(page,target,old.state);
        continue;
      }
      const report = {stateId: entry.stateId, resolved: entry.resolved, observedAt: new Date().toISOString(),
        baselineUnverified: old.state.elements.filter(e=>!e.preferredLocatorId).length,
        matchedUnverifiedGroupNodes: 0, verified: [], unresolved: 0,
        additionalControls: [], dropdowns: [], charts: [], customElements: {}, successfulReads: []};
      const handles = await page.locator(inventory).elementHandles();
      try {
        for (const h of handles) {
          const n = await h.evaluate(inspectNode);
          const a = n.attributes;
          const key = hash([scope, clean(n.role), [a.testId,a.id,a.name].find(stable) ?? clean(n.name), a.tag,a.type]);
          const group = groups.get(key) ?? [];
          const dynamic = n.tag === 'canvas' || n.role === 'combobox' || n.tag === 'select';
          if (dynamic) {
            if (n.tag === 'canvas') report.charts.push(await h.evaluate(el=>({
              width: el.width, height: el.height, labelled: Boolean(el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')),
              hasFallback: Boolean(el.textContent?.trim())
            })));
            else report.dropdowns.push(await h.evaluate(el=>{
              const id = el.getAttribute('aria-controls') || el.getAttribute('aria-owns');
              const box = id ? document.getElementById(id) : el;
              return {native: el.localName === 'select', expanded: el.getAttribute('aria-expanded') === 'true',
                renderedOptions: box?.querySelectorAll('option,[role=option]').length ?? 0};
            }));
          }
          const additional = !group.length && ['input','select','textarea','button'].includes(n.tag) &&
            await h.evaluate(el=>Boolean(el.closest('main,.ant-layout-content,form') && !el.closest('tbody,[role=row]')));
          if (!additional && !group.some(e=>!e.preferredLocatorId)) continue;
          let alreadyVerified = false;
          for (const e of group.filter(e=>e.preferredLocatorId && !e.scope.containerChain.length)) {
            const selector = e.locators.find(l=>l.id===e.preferredLocatorId);
            if (selector && (await verify(page,selector,h)).identityMatch) {alreadyVerified=true;break;}
          }
          if (alreadyVerified) continue;
          if (!additional) report.matchedUnverifiedGroupNodes++;
          const candidates = await h.evaluate(menuSelectors);
          candidates.push(...await h.evaluate(structuralFallback,{routes:c.application.allowedPathPrefixes}).catch(()=>[]));
          let verified = false;
          for (const value of candidates) {
            const check = await verify(page,{strategy:'css',value},h);
            if (check.identityMatch) {if (additional) report.additionalControls.push({tag:n.tag,css:value}); else report.verified.push({baselineGroup:key, css:value});verified=true;break;}
          }
          if (!verified && !additional) report.unresolved++;
        }
      } finally {await Promise.all(handles.map(h=>h.dispose()));}
      report.customElements = await page.evaluate(()=>{
        const custom = [...document.querySelectorAll('*')].filter(el=>el.localName.includes('-'));
        return {total:custom.length,openShadow:custom.filter(el=>el.shadowRoot).length,
          lightDomWithControls:custom.filter(el=>el.querySelector('button,input,select,[role=button]')).length};
      });
      await checkPage(page,s);
      if (routeUrl(c,page.url()) !== target) throw Error('View changed');
      report.dashboardOptions = await inspectDashboardOptions(page,target,old.state);
      report.successfulReads = [...reads].sort();
      results.push(report);
      console.log(entry.resolved,report.verified.length,report.unresolved,report.successfulReads.length);
    } finally {await page.close();}
  }
} finally {await run.close();}
await atomic(atlas,'partial-components.json',JSON.stringify({baselineRunId:evidence.runId,entries:results},null,2)+'\n');
