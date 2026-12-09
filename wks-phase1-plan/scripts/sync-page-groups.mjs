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
  '/review-management', '/call-centre/manage-reps', '/settings/organisation-settings/type-of-customer',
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
  let excluded = 0;
  for (const p of snapshot.pages) {
    const key = parts(p.url);
    if (!key || !paths.has(key[0]) || !queries.has(key[1])) { excluded++; continue; }
    const v = variant(...key);
    const observed = p.stateIds.map(id => states.get(id)).filter(Boolean);
    v.pilotStates = (v.pilotStates ?? 0) + observed.length;
  }
  const evidence = await readJson('pilot-gap-scan.json');
  for (const entry of evidence.entries) {
    if (entry.requested === entry.resolved || !states.has(entry.stateId)) continue;
    const [route, query] = parts(new URL(entry.requested, origin).href);
    const source = pages.get(route)?.get(query);
    if (source) source.pilotRedirect = {to: entry.resolved, observedRunId: evidence.runId};
  }
  const supplement = await readJson('partial-components.json');
  if (supplement.baselineRunId !== evidence.runId) throw Error('Wrong component baseline');
  for (const entry of supplement.entries) {
    if (!states.has(entry.stateId)) continue;
    const [route, query] = parts(new URL(entry.resolved, origin).href);
    const target = pages.get(route)?.get(query);
    if (target) target.componentScan = {file: 'partial-components.json', stateId: entry.stateId,
      verifiedLocators: entry.verified.length, additionalControls: entry.additionalControls.length,
      unresolvedLiveNodes: entry.unresolved, unresolvedByRole: entry.unresolvedByRole,
      verifiedCollections: entry.ambiguousGroups?.filter(group => group.collectionCss).length,
      ...(entry.dashboardOptions?.status === 'expanded' ? {dashboardOptionCount: entry.dashboardOptions.renderedOptions} : {})};
  }
  const records = [...pages.keys()].sort().map(route => ({
    route, variants: [...pages.get(route).keys()].sort().map(query => ({query, ...pages.get(route).get(query)})),
  }));
  const gaps = records.flatMap(({route, variants}) => variants.filter(v =>
    !v.pilotStates && !v.pilotRedirect && !route.includes('{') && route !== '/auth/login'
  ).map(v => origin + route + (v.query ? '?' + v.query : ''))).filter(url => routeUrl(config, url));
  const catalog = {pilotRunId: snapshot.index.runId, excludedPilotPages: excluded, pages: records,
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
