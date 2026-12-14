import { chromium, type BrowserContext, type Page } from "playwright";
import { rm, readFile } from "node:fs/promises";
import { atomic, missing, safePath } from "./files.js";
import { lock } from "./lock.js";
import type { Settings } from "./config.js";
import { guard } from "./network.js";
import { fail } from "./errors.js";
export class Tabs {
  readonly entries = new Map<
    Page,
    { id: number; closed: boolean; crashed: boolean }
  >();
  constructor(ctx: BrowserContext, limit: number, issues: Set<string>) {
    const track = (p: Page) => {
      if (this.entries.has(p)) return;
      const info = { id: this.entries.size + 1, closed: false, crashed: false };
      this.entries.set(p, info);
      if (ctx.pages().length > limit) {
        issues.add("tab_cap");
        void p.close().catch(() => {});
      }
      p.on("popup", track);
      p.on("close", () => {
        info.closed = true;
      });
      p.on("crash", () => {
        info.crashed = true;
      });
      p.on("download", (d) => {
        void d.cancel().catch(() => {});
      });
    };
    ctx.on("page", track);
    ctx.pages().forEach(track);
  }
}
type Storage = Awaited<ReturnType<BrowserContext["storageState"]>>;
interface Session {
  storage: Storage;
  origin: string;
  session: Record<string, string>;
}
export async function openBrowser(
  settings: Settings,
  mode: "auto" | "manual" | "reuse",
  runId?: string,
) {
  const { config: c, privateRoot } = settings,
    release = await lock(privateRoot);
  let shutdown: (() => Promise<void>) | undefined;
  try {
    let saved: Session | undefined;
    if (mode === "reuse")
      try {
        saved = JSON.parse(
          await readFile(await safePath(privateRoot, "session.json"), "utf8"),
        );
      } catch (e) {
        if (!missing(e)) throw e;
        fail("AUTH_REQUIRED");
      }
    const options = {
      headless: mode === "manual" ? false : c.browser.headless,
      channel: c.browser.channel === "chromium" ? undefined : c.browser.channel,
    };
    const nativeNetwork = c.browser.networkMode === "native";
    const contextOptions = {
      serviceWorkers: nativeNetwork && !settings.blockServiceWorkers ? ("allow" as const) : ("block" as const),
      acceptDownloads: false,
      locale: c.application.locale,
    };
    let ctx: BrowserContext;
    if (c.auth.storage === "persistent_profile") {
      ctx = await chromium.launchPersistentContext(
        await safePath(privateRoot, "profile"),
        { ...options, ...contextOptions },
      );
      shutdown = () => ctx.close();
      if (saved)
        await ctx.addCookies(
          saved.storage.cookies.filter((cookie) => cookie.expires === -1),
        );
    } else {
      const browser = await chromium.launch(options);
      shutdown = () => browser.close();
      ctx = await browser.newContext({
        ...contextOptions,
        storageState: saved?.storage,
      });
    }
    ctx.setDefaultTimeout(c.browser.timeoutMs);
    ctx.setDefaultNavigationTimeout(c.browser.timeoutMs);
    if (saved && c.application.allowedOrigins.includes(saved.origin)) {
      const data = Object.entries(saved.session).filter(([k]) =>
        c.auth.sessionStorageKeys.includes(k),
      );
      await ctx.addInitScript(
        ({ origin, data }) => {
          if (location.origin === origin)
            for (const [k, v] of data) sessionStorage.setItem(k, v);
        },
        { origin: saved.origin, data },
      );
    }
    const issues = new Set<string>(),
      tabs = new Tabs(ctx, c.discovery.maxTabs, issues);
    if (!nativeNetwork) await guard(ctx, c, mode !== "reuse", issues, settings.allowApiRead, runId);
    const page =
      ctx.pages().find((existing) => existing.url() === "about:blank") ??
      (await ctx.newPage());
    return {
      ctx,
      page,
      tabs,
      issues,
      save: async () => {
        const origin = new URL(page.url()).origin;
        if (!c.application.allowedOrigins.includes(origin))
          fail("AUTH_REQUIRED");
        const session = await page.evaluate(
          (keys) =>
            Object.fromEntries(
              keys
                .filter((k) => sessionStorage.getItem(k) !== null)
                .map((k) => [k, sessionStorage.getItem(k)]),
            ),
          c.auth.sessionStorageKeys,
        );
        await atomic(
          privateRoot,
          "session.json",
          JSON.stringify({
            storage: await ctx.storageState({ indexedDB: true }),
            origin,
            session,
          }),
        );
      },
      close: async () => {
        try {
          await shutdown?.();
        } finally {
          release();
        }
      },
    };
  } catch (e) {
    try {
      await shutdown?.();
    } finally {
      release();
    }
    throw e;
  }
}
export type BrowserRun = Awaited<ReturnType<typeof openBrowser>>;
export async function clearAuth(settings: Settings) {
  const release = await lock(settings.privateRoot);
  try {
    await rm(await safePath(settings.privateRoot, "session.json"), {
      force: true,
    });
    await rm(await safePath(settings.privateRoot, "profile"), {
      recursive: true,
      force: true,
    });
  } finally {
    release();
  }
}
