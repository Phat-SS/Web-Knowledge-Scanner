import type { Page } from "playwright";
import type { Settings } from "./config.js";
import { openBrowser } from "./browser.js";
import { locate } from "./locate.js";
import { routeUrl } from "./policy.js";
import { fail, codeOf } from "./errors.js";
export async function checkPage(page: Page, { config: c }: Settings) {
  if (!routeUrl(c, page.url()) || page.url() === c.auth.loginUrl)
    fail("AUTH_REQUIRED");
  await checkAuthMarkers(page, c);
}
// Record adapters check exact, private URL bindings before checking UI markers.
export async function checkAuthMarkers(page: Page, c: Settings["config"]) {
  const success = locate(page, c.auth.successMarker),
    login = locate(page, c.auth.loginMarker);
  if (
    (await success.count()) !== 1 ||
    !(await success.isVisible()) ||
    ((await login.count()) &&
      (await login.evaluateAll((nodes) =>
        nodes.some((n) => n.getClientRects().length > 0),
      )))
  )
    fail("AUTH_REQUIRED");
}
export async function visitProtected(page: Page, s: Settings, url: string) {
  if (!routeUrl(s.config, url)) fail("POLICY_DENIED");
  const before = page.url();
  const res = await page.goto(url, { waitUntil: "domcontentloaded" });
  if (res?.status() === 403) fail("ACCESS_DENIED");
  if (res?.status() === 401) fail("AUTH_REQUIRED");
  if (res && !res.ok()) fail("RUNTIME_ERROR");
  if (
    !res &&
    (new URL(before).href.split("#")[0] !== new URL(url).href.split("#")[0] ||
      page.url() !== url)
  )
    fail("RUNTIME_ERROR");
  await locate(page, s.config.auth.successMarker)
    .waitFor({ state: "visible" })
    .catch(() => fail("AUTH_REQUIRED"));
  await checkPage(page, s);
}
export async function authenticate(
  s: Settings,
  mode: "auto" | "manual" | "reuse",
  open = openBrowser,
) {
  try {
    const run = await open(s, mode);
    try {
      const { auth } = s.config,
        { page } = run;
      if (mode === "reuse") await visitProtected(page, s, auth.checkUrl);
      else {
        await page.goto(auth.loginUrl, { waitUntil: "domcontentloaded" });
        if (mode === "auto") {
          const email = process.env[auth.emailEnv],
            pass = process.env[auth.passwordEnv];
          if (!email || !pass) fail("AUTH_REQUIRED");
          for (const [sel, value] of [
            [auth.emailSelector, email],
            [auth.passwordSelector, pass],
            [auth.submitSelector, null],
          ] as const) {
            if (page.url() !== auth.loginUrl) fail("POLICY_DENIED");
            const el = locate(page, sel);
            await el
              .waitFor({
                state: "visible",
                timeout: s.config.browser.timeoutMs,
              })
              .catch(() => fail("AUTH_INTERACTIVE_REQUIRED"));
            if ((await el.count()) !== 1) fail("AUTH_INTERACTIVE_REQUIRED");
            if (value === null) await el.click();
            else await el.fill(value);
          }
        }
        await locate(page, auth.successMarker)
          .waitFor({ state: "visible", timeout: auth.timeoutMs })
          .catch(() =>
            fail(
              mode === "manual" ? "AUTH_TIMEOUT" : "AUTH_INTERACTIVE_REQUIRED",
            ),
          );
        await checkPage(page, s);
        await run.save();
      }
      return { status: "verified" as const };
    } finally {
      await run.close();
    }
  } catch (e) {
    return { status: "failed" as const, code: codeOf(e) };
  }
}
