import fs from 'node:fs/promises';
import path from 'node:path';

import { atomic } from '../dist/files.js';
import { loadConfig, scopeOf } from '../dist/config.js';
import { routeUrl } from '../dist/policy.js';
import { current } from '../dist/knowledge.js';
import { allowCrmRead, configureCrmApi } from './crm-api.mjs';
import { crmLogin } from './crm-login.mjs';
import { authenticate } from '../dist/auth.js';
import { newRun, execute } from '../dist/run.js';
import { journal } from '../dist/journal.js';


const atlas = 'knowledge/siliconstack-dev-adelaide/published/atlas';
const origin = 'https://crm.siliconstack.com.au';
const readJson = async file => JSON.parse(await fs.readFile(path.join(atlas, file), 'utf8'));
const routes = await readJson('routes.json');
const index = await readJson('index.json');
const settings = await loadConfig('config/scanner.local.yaml');
const config = settings.config;
if (config.application.accountAlias !== 'adelaide-mini-garage-pilot' ||
    config.application.environment !== 'CRM-Dev' || config.application.role !== 'super-admin' ||
    config.application.locale !== 'en-AU' || config.application.id !== 'siliconstack-crm' ||
    config.application.allowedOrigins.length !== 1 || config.application.allowedOrigins[0] !== origin)
  throw Error('Unexpected pilot scope');

// Only reviewed route names and query values may leave the private snapshot.
const paths = new Set([
  '/settings/global-settings/survey-questions/{id}', '/review-management', '/call-centre/manage-reps', '/settings/organisation-settings/type-of-customer',
  '/marketing/setup-campaign-quick', '/settings/global-settings/add-remove-user',
  ...['internal','whats-app','sms','call-script','email'].map(kind => '/marketing/templates/' + kind + '/{id}'),
  ...['/automations/touchpoints','/settings/global-settings/coupon','/settings/global-settings/service-plans',
      '/settings/global-settings/organisation-groups'].map(base => base + '/{id}'),
]);
const queries = new Set(['', 'tab=settings', 'preset=0', 'tab=board', 'tab=Settings', 'tab=completed-call']);
function parts(input) {
  const u = new URL(input);
  if (u.origin !== origin || u.username || u.password || u.hash) return;
  u.searchParams.sort();
  return [u.pathname.replaceAll('%7Bid%7D','{id}').replaceAll('%7Broute%7D','{route}')
    .replace(/\/:recordId(?=\/|$)/g,'/{id}'), u.searchParams.toString()];
}
// Only generic, exact application controls can be exported from the private DOM.
const publicControlNames = new Set([
  'Add','Apply','Back','Cancel','Clear','Clear All','Close','Continue','Create','Delete','Done','Edit',
  'Export','Filter','Filters','Login','Next','Previous','Refresh','Reset','Save','Search','Select All','Settings',
  'Dashboard','List Builder','Customer Search','Marketing','Templates','Reports','Overview','Details','Vehicles','History',
]);
const publicControlRoles = new Set(['button','link','tab','menuitem','textbox','combobox','checkbox','radio','switch','searchbox']);
function shareableControl(e) {
  if (!publicControlRoles.has(e.role) || e.scope.frameChain.length || e.scope.containerChain.length) return null;
  for (const locator of e.locators) {
    if (locator.count !== 1 || !locator.identityMatch || locator.status !== 'VERIFIED') continue;
    if (locator.strategy === 'role' && locator.role === e.role && locator.exact && publicControlNames.has(locator.name)) {
      return {role:e.role,name:locator.name,exact:true};
    }
  }
  return null;
}
async function syncCatalog() {
  const pages = new Map();
  function variant(route, query) {
    if (!pages.has(route)) pages.set(route, new Map());
    const variants = pages.get(route);
    if (!variants.has(query)) variants.set(query, {});
    return variants.get(query);
  }
  for (const entry of routes) {
    const [route, query] = parts(entry.url);
    paths.add(route);
    queries.add(query);
    const v = variant(route, query);
    v.qaPages = [...new Set([...(v.qaPages ?? []), entry.pageFile])].sort();
  }
  for (const entry of index.pages) {
    const [route, query] = parts(entry.url);
    const v = variant(route, query);
    v.atlasFiles = [...new Set([...(v.atlasFiles ?? []), entry.file])].sort();
  }
  variant('/auth/login','').atlasFiles = ['01-login.json'];
  const snapshot = await current(settings);
  if (!snapshot || JSON.stringify(snapshot.index.scope) !== JSON.stringify(scopeOf(config)))
    throw Error('Pilot snapshot missing or wrong scope');
  const states = new Map(snapshot.states.map(state => [state.stateId, state]));
  const latestStates = new Map();
  let excluded = 0;
  for (const p of snapshot.pages) {
    const key = parts(p.url);
    if (!key || !paths.has(key[0]) || !queries.has(key[1])) { excluded++; continue; }
    const v = variant(...key);
    const observed = p.stateIds.map(id => states.get(id)).filter(Boolean);
    v.pilotStates = (v.pilotStates ?? 0) + observed.length;
    for (const state of observed) {
      const prior = latestStates.get(v);
      if (!prior || state.observedAt > prior.observedAt) latestStates.set(v,state);
    }
  }
  const evidence = await readJson('pilot-gap-scan.json');
  for (const entry of evidence.entries) {
    if (entry.requested === entry.resolved || !states.has(entry.stateId)) continue;
    const [route, query] = parts(new URL(entry.requested, origin).href);
    const source = pages.get(route)?.get(query);
    if (source) source.pilotRedirect = {to: entry.resolved, observedRunId: evidence.runId};
  }
  const recordVisits = await readJson('record-visits.json');
  for (const entry of recordVisits.visits) {
    if (entry.requested === entry.resolved || !states.has(entry.stateId)) continue;
    const [route,query] = parts(new URL(entry.requested,origin).href);
    variant(route,query).pilotRedirect = {to:entry.resolved,observedRunId:recordVisits.runId};
  }
  const supplement = await readJson('partial-components.json');
  if (supplement.baselineRunId !== evidence.runId) throw Error('Wrong component baseline');
  for (const entry of supplement.entries) {
    if (!states.has(entry.stateId)) continue;
    const [route, query] = parts(new URL(entry.resolved, origin).href);
    const target = pages.get(route)?.get(query);
    if (!target) continue;
    target.componentScan = {file: 'partial-components.json', stateId: entry.stateId,
      verifiedLocators: entry.verified.length, additionalControls: entry.additionalControls.length,
      unresolvedLiveNodes: entry.unresolved, unresolvedByRole: entry.unresolvedByRole,
      verifiedCollections: entry.ambiguousGroups?.filter(group => group.collectionCss).length,
      ...(entry.dashboardOptions?.status === 'expanded' ? {dashboardOptionCount: entry.dashboardOptions.renderedOptions} : {})};
    const review = entry.ambiguityReview;
    if (!review) continue;
    const groups = review.groups;
    const count = items => items.reduce((sum,item)=>sum+item.nodes,0);
    target.componentScan.ambiguityReview = {
      observedAt: review.observedAt,
      previousNodes: review.priorNodes,
      observedNodes: groups.reduce((sum,g)=>sum+g.liveNodes,0),
      individual: groups.reduce((sum,g)=>sum+g.individual.length,0),
      groupOnly: count(groups.flatMap(g=>g.groupOnly)),
      unresolved: count(groups.flatMap(g=>g.unresolved)),
      verifiedActionOwners: [...new Set(groups.flatMap(g => [...g.individual,...g.groupOnly,...g.unresolved].map(x=>x.ownerLocator).filter(Boolean)))],
      unresolvedActionNodes: count(groups.flatMap(g=>g.unresolved.filter(x=>x.action!=='no-action-marker'))),
      groupOnlyDetails: groups.flatMap(g=>g.groupOnly.map(({action,nodes,css,observation})=>({
        role:g.role, area:g.area, signature:g.signature, action,nodes,css, ...(observation && {observation}),
      }))),
    };
  }
  const records = [...pages.keys()].sort().map(route => ({
    route, variants: [...pages.get(route).keys()].sort().map(query => ({query, ...pages.get(route).get(query)})),
  }));
  const gaps = records.flatMap(({route, variants}) => variants.filter(v =>
    !v.pilotStates && !v.pilotRedirect && !route.includes('{') && route !== '/auth/login'
  ).map(v => origin + route + (v.query ? '?' + v.query : ''))).filter(url => routeUrl(config, url));
  // Audit the configured entry points too, including any absent from the historical atlas.
  const configuredRoots = [...new Set(config.application.allowedPathPrefixes)].sort();
  if (configuredRoots.some(route=>!/^\/[a-z/-]+$/.test(route))) throw Error('Unexpected private route in scope');
  const entryPoints = configuredRoots.map(route=>{
    const v = pages.get(route)?.get('');
    return {route, status: v?.pilotStates ? 'observed' : v?.pilotRedirect ? 'observed_redirect' : 'missing'};
  });
  for (const {route,status} of entryPoints) {
    if (status === 'missing' && !gaps.includes(origin+route) && routeUrl(config,origin+route)) gaps.push(origin+route);
  }
  const coverage = [];
  for (const {route,variants} of records) {
    const template = route.includes('{');
    const allowed = configuredRoots.some(prefix=>route===prefix || route.startsWith(prefix+'/'));
    if (!allowed) continue;
    for (const variant of variants) {
      const url = route+(variant.query?'?'+variant.query:'');
      if (!template && !routeUrl(config,origin+url)) continue;
      const v = pages.get(route).get(variant.query);
      const latest = latestStates.get(v);
      const status = v.pilotRedirect ? 'observed_redirect' : latest ? 'pilot_snapshot' :
        v.qaPages?.length && template ? 'qa_template_only' : 'missing';
      coverage.push({url,status,
        ...(v.pilotRedirect && {destination:v.pilotRedirect.to}),
        ...(v.qaPages?.length && {qaPages:v.qaPages}),
        ...(latest && {stateCount:v.pilotStates,latestStateId:latest.stateId,observedAt:latest.observedAt,
          coverage:latest.coverage,elements:latest.elements.length,
          elementsWithVerifiedLocator:latest.elements.filter(e=>e.locators.some(l=>l.id===e.preferredLocatorId && l.identityMatch && l.count===1)).length,
          components:latest.components.length,
          publicControls:latest.elements.map(shareableControl).filter(Boolean)})});
    }
  }
  await atomic(atlas,'adelaide-scope.json',JSON.stringify({pilotRunId:snapshot.index.runId,entryPoints,coverage},null,2)+'\n');
  const catalog = {scopeCoverageFile:'adelaide-scope.json',pilotRunId: snapshot.index.runId, excludedPilotPages: excluded, pages: records,
    missingPilotRoutesInScope: gaps.map(url => url.slice(origin.length))};
  await atomic(atlas, 'page-groups.json', JSON.stringify(catalog, null, 2) + '\n');
  console.log(JSON.stringify({pages: records.length, variants: records.reduce((n,r)=>n+r.variants.length,0), gaps: gaps.length, excluded}));
  return gaps;
}
const gaps = await syncCatalog();
if (process.argv.includes('--scan')) {
  settings.allowApiRead = allowCrmRead;
  configureCrmApi(config);
  config.browser.headless = true;
  config.discovery.exploreActions = false;
  config.discovery.followDiscoveredRoutes = false;
  let auth = await authenticate(settings, 'reuse');
  if (auth.status !== 'verified' && auth.code === 'AUTH_REQUIRED') {
    console.log('session', auth.code);
    auth = await crmLogin(settings, 'auto');
  }
  console.log('auth', auth.status, auth.code ?? '');
  if (auth.status !== 'verified') process.exitCode = 3;
  else if (gaps.length) {
    const record = newRun(settings, gaps, true);
    const db = await journal(settings.privateRoot);
    try { db.save(record); } finally { db.close(); }
    const result = await execute(settings, record.runId, new AbortController().signal);
    console.log('scan', result.status, result.progress.captures.length, result.code ?? '');
    if (result.directory) await syncCatalog();
    if (result.status !== 'complete') process.exitCode = 4;
  }
}
