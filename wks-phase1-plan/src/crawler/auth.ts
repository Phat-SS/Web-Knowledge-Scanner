import type { BrowserContext, Locator, Page } from "playwright";
import { type CrawlerConfig, MissingEnv, expand } from "./config.js";
import { type Log, readJson, sleep, writeAtomic } from "./util.js";

/** Thrown by guard(): the current page shows the app is logged out. Recoverable by relogin(). */
export class SessionExpired extends Error {
  constructor() {
    super("SESSION_EXPIRED");
    this.name = "SessionExpired";
  }
}
export type AuthCode =
  | "CREDENTIALS_MISSING"
  | "LOGIN_REJECTED"
  | "INTERACTIVE_REQUIRED"
  | "LOGIN_FAILED"
  | "TOO_MANY_RELOGINS";
/** Not recoverable automatically: the crawl stops and the checkpoint is kept. */
export class AuthBlocked extends Error {
  constructor(
    readonly code: AuthCode,
    detail?: string,
  ) {
    super(detail ? `${code}: ${detail}` : code);
    this.name = "AuthBlocked";
  }
}

interface SavedSession {
  storage: Awaited<ReturnType<BrowserContext["storageState"]>>;
  origin: string;
  session: Record<string, string>;
}
export const loadSession = (file: string) => readJson<SavedSession>(file);

export function targetLocator(
  page: Page,
  t: CrawlerConfig["auth"]["steps"][number]["target"],
): Locator {
  if (t.placeholder !== undefined)
    return page.getByPlaceholder(t.placeholder, { exact: t.exact });
  if (t.label !== undefined) return page.getByLabel(t.label, { exact: t.exact });
  if (t.role !== undefined)
    return page.getByRole(t.role as Parameters<Page["getByRole"]>[0], {
      name: t.name,
      exact: t.exact,
    });
  if (t.css !== undefined) return page.locator(t.css);
  return page.getByText(t.text!, { exact: t.exact });
}

export class AuthManager {
  /** Set by the response watcher when an API answers 401. */
  dirty = false;
  relogins = 0;
  private origins: string[];
  constructor(
    private ctx: BrowserContext,
    private cfg: CrawlerConfig,
    private sessionFile: string,
    private log: Log,
  ) {
    this.origins = cfg.auth.unauthorizedApiOrigins;
  }

  watch(page: Page) {
    page.on("response", (r) => {
      if (r.status() !== 401) return;
      try {
        if (this.origins.includes(new URL(r.url()).origin)) this.dirty = true;
      } catch {
        /* ignore malformed urls */
      }
    });
  }

  isLoginPath(url: string): boolean {
    try {
      const p = new URL(url).pathname;
      return this.cfg.auth.loginPathPrefixes.some((x) => p.startsWith(x));
    } catch {
      return false;
    }
  }

  async loggedOut(page: Page): Promise<boolean> {
    if (this.dirty || this.isLoginPath(page.url())) return true;
    for (const m of this.cfg.auth.loggedOutMarkers)
      if (await page.locator(m).first().isVisible().catch(() => false))
        return true;
    return false;
  }

  /** Call after every navigation / interaction that could reveal an expired session. */
  async guard(page: Page) {
    if (await this.loggedOut(page)) throw new SessionExpired();
  }

  async isAuthenticated(page: Page): Promise<boolean> {
    if (await this.loggedOut(page)) return false;
    return page
      .locator(this.cfg.auth.successMarker)
      .first()
      .isVisible()
      .catch(() => false);
  }

  /**
   * Interactive-looking blockers (MFA, captcha) are NOT bypassed. Wrong credentials are NOT retried
   * (avoids account lockout). Only transient failures are retried.
   */
  async relogin(
    page: Page,
    onAuthPage?: (page: Page) => Promise<void>,
  ): Promise<void> {
    const a = this.cfg.auth;
    let lastError: unknown;
    for (let attempt = 1; attempt <= a.maxLoginAttemptsInRow; attempt++) {
      if (this.relogins >= a.maxReloginsPerRun)
        throw new AuthBlocked("TOO_MANY_RELOGINS", String(this.relogins));
      try {
        await this.login(page, onAuthPage);
        this.relogins++;
        this.log(`login ok (relogins this run: ${this.relogins})`);
        return;
      } catch (e) {
        if (e instanceof AuthBlocked) throw e;
        if (e instanceof MissingEnv)
          throw new AuthBlocked("CREDENTIALS_MISSING", e.variable);
        lastError = e;
        this.log(`login attempt ${attempt} failed: ${(e as Error).name}`);
        await sleep(1500 * attempt);
      }
    }
    throw new AuthBlocked("LOGIN_FAILED", (lastError as Error)?.name);
  }

  private async login(
    page: Page,
    onAuthPage?: (page: Page) => Promise<void>,
  ) {
    const a = this.cfg.auth;
    // Fail fast and clearly if secrets are absent, before touching the browser.
    for (const step of a.steps)
      if (step.action === "fill" && step.value) expand(step.value);
    await this.ctx.clearCookies();
    await page.goto(new URL(a.loginPath, this.cfg.app.baseUrl).href, {
      waitUntil: "domcontentloaded",
    });
    await page
      .evaluate(() => {
        sessionStorage.clear();
        localStorage.clear();
      })
      .catch(() => {});
    this.dirty = false;
    let capturedPath = "";
    for (const step of a.steps) {
      let pathname = new URL(page.url()).pathname;
      if (step.onlyOnPath) {
        const re = new RegExp(step.onlyOnPath);
        if (!re.test(pathname)) {
          // the previous click may still be navigating: wait for this step's page OR for the app shell
          const reached = await Promise.race([
            page
              .waitForURL((u) => re.test(u.pathname), {
                timeout: step.optional ? 6000 : step.waitMs,
              })
              .then(() => true),
            page
              .locator(a.successMarker)
              .first()
              .waitFor({ state: "visible", timeout: step.optional ? 6000 : step.waitMs })
              .then(() => false),
          ]).catch(() => false);
          if (!reached) continue;
          pathname = new URL(page.url()).pathname;
        }
      }
      const loc = targetLocator(page, step.target);
      try {
        await loc.first().waitFor({
          state: "visible",
          timeout: step.optional ? Math.min(step.waitMs, 4000) : step.waitMs,
        });
      } catch (e) {
        if (step.optional) continue;
        throw e;
      }
      if (onAuthPage && pathname !== capturedPath) {
        capturedPath = pathname;
        await onAuthPage(page).catch(() => {});
      }
      if ((await loc.count()) !== 1) throw new Error("ambiguous login target");
      if (step.action === "fill") await loc.fill(expand(step.value ?? ""));
      else if (step.action === "click") await loc.click();
      else await this.antdSelect(page, loc, expand(step.value ?? ""));
    }
    try {
      await page
        .locator(a.successMarker)
        .first()
        .waitFor({ state: "visible", timeout: a.loginTimeoutMs });
    } catch {
      throw await this.classifyFailure(page);
    }
    if (this.isLoginPath(page.url()))
      throw await this.classifyFailure(page);
    this.dirty = false;
    await this.save(page);
  }

  private async antdSelect(page: Page, container: Locator, want: string) {
    const shown = async () =>
      (
        (await container
          .locator(".ant-select-selection-item")
          .first()
          .textContent()
          .catch(() => "")) ?? ""
      )
        .trim()
        .toLowerCase();
    if ((await shown()) === want.trim().toLowerCase()) return;
    await container.click();
    const input = container.locator("input").first();
    await input.fill(want).catch(() => {});
    const option = page
      .locator(".ant-select-item-option:visible")
      .filter({ hasText: new RegExp(`^\\s*${escapeRe(want)}\\s*$`, "i") });
    await option.first().click({ timeout: 10000 });
    if ((await shown()) !== want.trim().toLowerCase())
      throw new Error("select value mismatch");
  }

  private async classifyFailure(page: Page): Promise<AuthBlocked> {
    const interactive = await page
      .locator(
        'input[autocomplete="one-time-code"], iframe[src*="captcha" i], iframe[src*="recaptcha" i], :text-matches("verification code|one-time|two-factor|captcha|i am not a robot", "i")',
      )
      .first()
      .isVisible()
      .catch(() => false);
    return interactive
      ? new AuthBlocked(
          "INTERACTIVE_REQUIRED",
          "MFA/captcha needs a human; sign in manually then re-run",
        )
      : new AuthBlocked("LOGIN_REJECTED", "credentials were not accepted");
  }

  async save(page: Page) {
    const origin = new URL(page.url()).origin;
    const session = await page.evaluate(
      (keys) =>
        Object.fromEntries(
          keys
            .filter((k) => sessionStorage.getItem(k) !== null)
            .map((k) => [k, sessionStorage.getItem(k)]),
        ),
      this.cfg.auth.sessionStorageKeys,
    );
    const data: SavedSession = {
      storage: await this.ctx.storageState(),
      origin,
      session: session as Record<string, string>,
    };
    await writeAtomic(this.sessionFile, JSON.stringify(data));
  }
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Re-hydrates sessionStorage keys (CRM keeps the selected organisation there). */
export async function restoreSessionStorage(
  ctx: BrowserContext,
  saved: SavedSession | undefined,
  keys: string[],
) {
  if (!saved) return;
  const data = Object.entries(saved.session).filter(([k]) => keys.includes(k));
  if (!data.length) return;
  await ctx.addInitScript(
    ({ origin, data }) => {
      if (location.origin === origin)
        for (const [k, v] of data) sessionStorage.setItem(k, v);
    },
    { origin: saved.origin, data },
  );
}
