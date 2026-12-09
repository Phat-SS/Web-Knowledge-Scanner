import { reviewAmbiguities } from './review-ambiguous.mjs';
import fs from 'node:fs/promises';
import { loadConfig, hash } from '../dist/config.js';
import { openBrowser } from '../dist/browser.js';
import { visitProtected, checkPage } from '../dist/auth.js';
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
// Only publish selectors made from UI structure or reviewed interface vocabulary.
function contextSelectors(el) {
  const tag = el.localName;
  const vocabulary = /^(?:ad|add|agent|all|allocation|appointment|appointments|average|builder|by|calendar|call|campaign|channel|clear|closed|communication|components|contact|conversion|count|create|customer|customers|daily|dashboard|date|dealer|dealership|details|distribution|draft|edit|email|end|filter|follow|for|form|from|gallery|global|group|grouping|history|hub|in|information|kpi|lead|leaderboard|leads|list|lms|location|lost|management|manager|marketing|my|name|new|no|of|open|opportunities|opportunity|organisation|outcome|overall|overview|owner|pending|performance|pipeline|province|range|rate|received|report|reports|review|sales|score|search|select|settings|show|sms|source|stage|start|state|status|summary|task|team|template|templates|time|to|total|touchpoints|type|user|vehicle|view|weekly|won)$/i;
  const stableText = node => {
    const text = node?.textContent?.trim().replace(/\s+/g,' ');
    return text && text.length <= 64 && text.split(/[ -]+/).every(word=>vocabulary.test(word)) ? text : null;
  };
  const classes = node => [...node.classList].filter(c=>
    /^(?:ant(?:icon)?-|fa-|lms-|lead-|date-range-|header-page|organisation__|empty-placeholder|list-builder|template-|marketing-|global-settings)[a-z_-]{1,72}$/.test(c) &&
    !/(?:selected|disabled|active|hidden|focused|loading|open)$/.test(c));
  const signatures = node => [node.localName,...classes(node).map(c=>'.'+c)];
  const hits = new Set();
  const unique = selector => {
    const nodes = document.querySelectorAll(selector);
    return nodes.length === 1 && nodes[0] === el;
  };
  const leaves = signatures(el);
  if (el.getAttribute('role') && /^[a-z]+$/.test(el.getAttribute('role')))
    leaves.push(tag+'[role="'+el.getAttribute('role')+'"]');
  // A tab's generated prefix can change while its semantic suffix stays stable.
  for (const node of [el,el.closest('[role=tabpanel]'),el.closest('[role=tab]')].filter(Boolean)) {
    for (const attr of ['id','aria-labelledby','aria-controls']) {
      const suffix = node.getAttribute(attr)?.match(/-(?:tab|panel)-([a-z]+(?:-[a-z]+)*)$/)?.[0];
      if (!suffix || !suffix.split('-').filter(Boolean).slice(1).every(w=>vocabulary.test(w))) continue;
      const anchor = node.localName+'['+attr+'$="'+suffix+'"]';
      for (const leaf of leaves) {
        const candidate = node===el ? anchor : anchor+' '+leaf;
        if (unique(candidate)) hits.add(candidate);
      }
    }
  }
  let branch = el;
  const textCandidates = new Set();
  for (let parent=el.parentElement, depth=0; parent && depth<7; branch=parent,parent=parent.parentElement,depth++) {
    if (parent.matches('tbody,[role=row]')) break;
    const stems = signatures(parent);
    const heading = [...parent.children].find(n=>n!==branch && n.matches('label,h1,h2,h3,h4,h5,.ant-form-item-label,.ant-card-head'));
    const name = stableText(heading);
    const direct = branch===el ? tag : branch.localName+' '+tag;
    if (name) textCandidates.add(parent.localName+':has(> '+heading.localName+':has-text('+JSON.stringify(name)+')) > '+direct);
    const anchor = branch.previousElementSibling;
    if (anchor) {
      const anchors = classes(anchor).map(cl=>'.'+cl);
      const labelled = stableText(anchor);
      if (labelled) textCandidates.add(anchor.localName+':text-is('+JSON.stringify(labelled)+') + '+direct);
      for (const prefix of anchors) {
        const candidate = prefix+' + '+direct;
        if (unique(candidate)) hits.add(candidate);
      }
    }
    for (const stem of stems) for (const leaf of leaves) {
      const candidate = stem+' '+leaf;
      if (unique(candidate)) hits.add(candidate);
    }
    if (parent.matches('.ant-select,.ant-form-item,.ant-picker,.ant-calendar-picker,form')) {
      for (const field of parent.querySelectorAll('input[id],select[id],textarea[id]')) {
        const words = field.id.replace(/([a-z])([A-Z])/g,'$1 $2').split(/[ _-]+/);
        if (!/^[A-Za-z][A-Za-z_-]{1,64}$/.test(field.id) || !words.every(w=>vocabulary.test(w))) continue;
        for (const stem of stems) for (const leaf of leaves) {
          const candidate = stem+':has('+field.localName+'[id="'+field.id+'"]) '+leaf;
          if (unique(candidate)) hits.add(candidate);
        }
      }
    }
    if (hits.size) break;
    for (const sibling of [branch.previousElementSibling,branch.nextElementSibling]) {
      if (!sibling || sibling.matches('tbody,[role=row]')) continue;
      const svg = sibling.matches('svg[data-icon]') ? sibling : sibling.querySelector('svg[data-icon]');
      const icon = svg?.getAttribute('data-icon');
      if (!icon || !/^[a-z][a-z-]{0,40}$/.test(icon)) continue;
      const svgSelector = 'svg[data-icon="'+icon+'"]';
      const adj = sibling===svg ? svgSelector : sibling.localName+':has('+svgSelector+')';
      for (const leaf of leaves) {
        const stem = branch===el ? leaf : branch.localName;
        const start = sibling===branch.previousElementSibling ? adj+' + '+stem : stem+':has(+ '+sibling.localName+')';
        // Nested :has() is invalid CSS. Use a parent that contains both direct children.
        const scope = sibling===branch.nextElementSibling ? parent.localName+':has(> '+sibling.localName+' '+svgSelector+') > ' : '';
        const candidate = scope+start+(branch===el ? '' : ' '+leaf);
        if (unique(candidate)) hits.add(candidate);
      }
    }
    if (hits.size) break;
  }
  return [...hits,...textCandidates];
}
// A set locator is useful for inventory, never for acting on an individual member.
function collectionLocator(nodes) {
  if (!nodes.length || nodes.some(n=>!n.isConnected)) return null;
  const members = new Set(nodes);
  const first = nodes[0];
  const tag = first.localName;
  const role = first.getAttribute('role');
  const candidates = [tag];
  if (role && /^[a-z]+$/.test(role)) candidates.push(tag+'[role="'+role+'"]');
  for (const cls of first.classList) {
    if (/^(?:anticon-|ant-|fa-)[a-z-]{1,48}$/.test(cls) && !/(?:hidden|active|selected|disabled|open)$/.test(cls))
      candidates.push(tag+'.'+cls);
  }
  for (const leaf of candidates) for (const prefix of ['', 'main ', 'header ', 'aside ', '.ant-form-item ', '.ant-select ', '.ant-picker ', '.ant-select-arrow ', '.ant-select-clear ', '.ant-select-dropdown ', '.ant-table ', '.ant-tabs ', '.ant-calendar-picker ', '.ant-pagination ']) {
    const selector = prefix+leaf;
    const matches = [...document.querySelectorAll(selector)];
    if (matches.length===members.size && matches.every(n=>members.has(n))) return selector;
  }
  return null;
}
// Only the two dashboard states in the baseline have a reviewed dropdown action.
async function inspectDashboardOptions(page, target, state) {
  if (new URL(target).pathname !== '/dashboard') return;
  const components = state.components.filter(x => x.type === 'dropdown' && x.coverage === 'partial');
  if (components.length !== 1) return {status:'ambiguous_component'};
  const e = state.elements.find(item => item.elementId === components[0].elementId);
  const selector = e?.locators.find(l => l.id === e.preferredLocatorId && l.status === 'VERIFIED');
  if (!selector || e.role !== 'combobox' || e.scope.containerChain.length || e.scope.frameChain.length) return {status:'unverified_control'};
  const widget = 'main .lead-acquisition-by-location-chart-card__province-select';
  const value = widget + ' input[role=combobox]';
  const control = page.locator(value);
  const trigger = page.locator(widget + ' .ant-select-selector');
  if (await control.count() !== 1 || await trigger.count() !== 1) throw Error('Province selector changed');
  const handle = await control.elementHandle();
  try {
    if (!(await verify(page,{strategy:'css',value},handle)).identityMatch ||
        !(await trigger.evaluate((node,input)=>node.contains(input),handle))) throw Error('Province selector mismatch');
    await checkPage(page,s);
    if (routeUrl(c,page.url()) !== target) throw Error('View changed');
    const listId = await control.getAttribute('aria-controls') ?? await control.getAttribute('aria-owns');
    if (!listId || !/^[a-zA-Z0-9_-]+$/.test(listId)) throw Error('Listbox reference missing');
    const popup = page.locator('.ant-select-dropdown:visible').filter({has:page.locator('[role=listbox][id="'+listId+'"]')});
    await trigger.click();
    try {
      await popup.waitFor({state:'visible',timeout:5000});
      const rows = popup.locator('.ant-select-item-option');
      await page.waitForFunction(id => {
        const portal = document.getElementById(id)?.closest('.ant-select-dropdown');
        return Boolean(portal?.querySelector('.ant-select-item-option'));
      }, listId, {timeout: 6000});
      const labels = await rows.allTextContents();
      const safe = /^(?:all(?: provinces| states)?|none|unknown|other|not specified|please select|international|national|australia|new south wales|victoria|queensland|tasmania|south australia|western australia|northern territory|australian capital territory|NSW|VIC|QLD|TAS|SA|WA|NT|ACT)$/i;
      const options = labels.map(t=>t.trim()).filter(t=>safe.test(t));
      return {status:'expanded', verifiedControl:value, renderedOptions:labels.length, options,
        redactedOptions:labels.length-options.length,
        scrollable:await popup.locator('.rc-virtual-list-holder').evaluateAll(nodes=>nodes.some(el=>el.scrollHeight>el.clientHeight+1))};
    } finally {
      await checkPage(page,s);
      if (routeUrl(c,page.url()) !== target) throw Error('View changed');
      await control.press('Escape');
      await popup.waitFor({state:'hidden',timeout:3000});
    }
  } finally {await handle.dispose();}
}

const routeArg = process.argv.indexOf('--route');
const selectedRoute = routeArg < 0 ? null : process.argv[routeArg+1];
if (routeArg >= 0 && !evidence.entries.some(entry=>entry.resolved === selectedRoute)) throw Error('Unknown baseline route');
const optionsOnly = process.argv.includes('--dashboard-options');
const reviewOnly = process.argv.includes('--review-ambiguous');
const prior = optionsOnly || reviewOnly || selectedRoute ? JSON.parse(await fs.readFile(atlas+'/partial-components.json','utf8')) : undefined;
if (prior && prior.baselineRunId !== evidence.runId) throw Error('Wrong component baseline');
const results = prior?.entries ?? [];
const run = await openBrowser(s, 'reuse');
try {
  for (const entry of evidence.entries) {
    if (selectedRoute && selectedRoute !== entry.resolved) continue;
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
      const contentRead = new Map([
        ['/marketing/templates/add','/marketing/common/template-types'],
        ['/lead-management/create-by-vn','/lms/common/stage'],
        ['/settings/global-settings/list-builder-components','/core/query-preset'],
        ['/dashboard','/core/common/state'],
      ]).get(new URL(target).pathname);
      const loaded = page.waitForResponse(res => {
        const u = new URL(res.url());
        return u.origin === apiOrigin && u.pathname === contentRead && res.ok();
      }, {timeout:30000}).then(()=>true,()=>false);
      await visitProtected(page, s, target);
      if (!await loaded) throw Error('Page data did not load for '+entry.resolved);
      await page.waitForLoadState('networkidle', {timeout: 8000}).catch(()=>{});
      await ready(page, c);
      if (routeUrl(c, page.url()) !== target) throw Error('View changed');
      if (reviewOnly) {
        const previous = results.find(x=>x.stateId===entry.stateId);
        if (new URL(target).pathname === '/dashboard') {
          await page.waitForFunction(()=>document.querySelectorAll('main canvas').length>=2 &&
            document.querySelectorAll('main .ant-table-column-sorters').length>=4, undefined, {timeout:c.browser.timeoutMs});
        }
        let review = await reviewAmbiguities(page,previous,old);
        if (new URL(target).pathname === '/dashboard') {
          // Report widgets may remount after their first render, detaching the sampled handles.
          const complete = result => result.groups.every(g => g.area !== 'main' || g.liveNodes >= g.priorNodes);
          if (!complete(review)) review = await reviewAmbiguities(page,previous,old);
          if (!complete(review)) throw Error('Dashboard widget sample incomplete: '+entry.resolved);
        }
        await checkPage(page,s);
        if (routeUrl(c,page.url()) !== target) throw Error('View changed');
        previous.ambiguityReview = review;
        continue;
      }
      if (optionsOnly) {
        const previous = results.find(x => x.stateId === entry.stateId);
        previous.dashboardOptions = await inspectDashboardOptions(page,target,old.state);
        continue;
      }
      const report = {stateId: entry.stateId, resolved: entry.resolved, observedAt: new Date().toISOString(),
        baselineUnverified: old.state.elements.filter(e=>!e.preferredLocatorId).length,
        matchedUnverifiedGroupNodes: 0, verified: [], unresolved: 0,
        unresolvedByRole: {}, additionalControls: [], dropdowns: [], charts: [], customElements: {}, successfulReads: []};
      const ambiguousGroups = new Map();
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
          candidates.push(...await h.evaluate(contextSelectors));
          candidates.push(...await h.evaluate(structuralFallback,{routes:c.application.allowedPathPrefixes}).catch(()=>[]));
          let verified = false;
          for (const value of candidates) {
            const check = await verify(page,{strategy:'css',value},h);
            if (check.identityMatch) {if (additional) report.additionalControls.push({tag:n.tag,css:value}); else report.verified.push({baselineGroup:key, css:value});verified=true;break;}
          }
          if (!verified && !additional) {
            report.unresolved++;
            const role = /^(img|separator|heading|canvas|tabpanel|presentation|table|div)$/.test(n.role) ? n.role : 'other';
            report.unresolvedByRole[role] = (report.unresolvedByRole[role] ?? 0) + 1;
            const area = await h.evaluate(el=>el.closest('header,aside,main,footer,nav')?.localName ?? 'page');
            const signature = await h.evaluate(el => {
              const icon = [...el.classList].find(cl=>/^anticon-[a-z-]{1,45}$/.test(cl));
              const component = ['ant-select-arrow','ant-select-clear','ant-select-dropdown','ant-calendar-picker','ant-table','ant-tabs','ant-pagination','ant-form-item'].find(cl=>el.closest('.'+cl));
              return [icon,component].filter(Boolean).join(' ');
            });
            const groupId = [key,role,area,signature].join(':');
            const observed = ambiguousGroups.get(groupId) ?? {baselineGroup:key,role,area,signature,nodes:0,visible:0,handles:[]};
            observed.handles.push(h);
            observed.nodes++;
            if (await h.isVisible()) observed.visible++;
            ambiguousGroups.set(groupId,observed);
          }
        }
        report.ambiguousGroups = [];
        for (const {handles:members,...group} of ambiguousGroups.values()) {
          const collectionCss = await page.evaluate(collectionLocator,members);
          if (collectionCss && members.length === 1 && (await verify(page,{strategy:'css',value:collectionCss},members[0])).identityMatch) {
            report.verified.push({baselineGroup:group.baselineGroup,css:collectionCss});
            report.unresolved--;
            if (!--report.unresolvedByRole[group.role]) delete report.unresolvedByRole[group.role];
          } else {
            report.ambiguousGroups.push({...group,collectionCss});
          }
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
      if (selectedRoute) {
        const index = results.findIndex(item=>item.stateId===entry.stateId);
        if (index < 0) throw Error('Missing prior state');
        results[index] = report;
      } else results.push(report);
      console.log(entry.resolved,report.verified.length,report.unresolved,report.successfulReads.length);
    } finally {await page.close();}
  }
} finally {await run.close();}
await atomic(atlas,'partial-components.json',JSON.stringify({baselineRunId:evidence.runId,entries:results},null,2)+'\n');
