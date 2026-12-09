import { pathToFileURL } from 'node:url';
import { loadConfig } from '../dist/config.js';
import { openBrowser } from '../dist/browser.js';
import { checkPage } from '../dist/auth.js';

import { allowCrmRead, configureCrmApi } from './crm-api.mjs';

export async function crmLogin(source, mode) {
  if (!['manual', 'auto'].includes(mode)) throw Error('Expected manual or auto');
  const settings = {...source, config: structuredClone(source.config)};
  const config = settings.config;
  const login = 'https://crm.siliconstack.com.au/auth/login';
  const picker = new URL('/auth/select-organisation', login).href;
  const dashboard = new URL('/dashboard', login).href;
  const organisation = 'Adelaide Mini Garage';
  if (config.auth.loginUrl !== login || config.application.accountAlias !== 'adelaide-mini-garage-pilot') {
    throw Error('Unexpected login scope');
  }
  // The user operates the native browser during manual sign-in.
  if (mode === 'manual') config.browser.networkMode = 'native';
  settings.allowApiRead = allowCrmRead;
  configureCrmApi(config, mode === 'auto');
  if (mode === 'auto') config.browser.headless = true;
  const run = await openBrowser(settings, mode);
  const page = run.page;
  const orgMarker = page.locator('header .ant-dropdown-trigger').filter({ hasText: /^\s*Adelaide Mini Garage\s*$/i });
  async function control(locator, url) {
    await locator.waitFor({state: 'visible'});
    if (page.url() !== url || await locator.count() !== 1) throw Error('Unexpected login state');
    return locator;
  }
  async function automaticLogin() {
    const email = process.env[config.auth.emailEnv];
    const password = process.env[config.auth.passwordEnv];
    if (!email || !password) throw Error('Missing credentials');
    await (await control(page.getByPlaceholder('Enter your email'), login)).fill(email);
    await (await control(page.getByRole('button', {name: 'Continue', exact: true}), login)).click();
    await (await control(page.locator('input[type=password]'), login)).fill(password);
    await (await control(page.getByRole('button', {name: 'Login', exact: true}), login)).click();
    await page.waitForURL(u => u.href === picker || u.origin + u.pathname === dashboard);
    if (page.url() !== picker) return;
    const chosen = page.locator('.ant-select-selection-item');
    const matches = async () => (await chosen.innerText()).trim().toLowerCase() === organisation.toLowerCase();
    await control(chosen, picker);
    if (!(await matches())) {
      const combo = page.getByRole('combobox');
      await (await control(page.locator('.ant-select-selector').filter({has: combo}), picker)).click();
      await (await control(combo, picker)).fill(organisation);
      const option = page.locator('.ant-select-item-option:visible').filter({hasText: /^Adelaide Mini Garage$/i});
      await (await control(option, picker)).click();
    }
    if (!(await matches())) throw Error('Organisation mismatch');
    await (await control(page.getByRole('button', {name: 'Next', exact: true}), picker)).click();
  }
  try {
    await page.goto(login, {waitUntil: 'domcontentloaded'});
    if (mode === 'manual') {
      await page.bringToFront();
      console.log('LOGIN_WINDOW_OPEN');
    } else {
      await automaticLogin();
    }
    await orgMarker.waitFor({timeout: mode === 'manual' ? 0 : config.browser.timeoutMs});
    if (new URL(page.url()).origin + new URL(page.url()).pathname !== dashboard) throw Error('Unexpected destination');
    await checkPage(page, settings);
    await run.save();
    return {status: 'verified'};
  } catch {
    return {status: 'failed', code: 'LOGIN_NOT_VERIFIED'};
  } finally {
    await run.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await crmLogin(await loadConfig('config/scanner.local.yaml'), process.argv[2]);
  console.log(result.status === 'verified' ? 'ADELAIDE_SESSION_SAVED' : result.code);
  if (result.status !== 'verified') process.exitCode = 3;
}
