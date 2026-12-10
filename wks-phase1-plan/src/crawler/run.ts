import path from "node:path";
import { mkdir, open, readFile, rm } from "node:fs/promises";
import { chromium, type Browser, type Page } from "playwright";
import type { CrawlerConfig } from "./config.js";
import {
  AuthBlocked,
  AuthManager,
  SessionExpired,
  loadSession,
  restoreSessionStorage,
} from "./auth.js";
import { type Ctx, capturePage, navigate } from "./capture.js";
import { type Readiness, finalize, writePage } from "./kb.js";
import { discoverNavigation } from "./nav.js";
import { State, type Checkpoint } from "./state.js";
import { type Log, consoleLog, pathAllowed, readJson, urlKey } from "./util.js";

export interface RunOptions {
  fresh?: boolean;
  headed?: boolean;
  /** Stop after N pages this run (the checkpoint keeps the rest). */
  limit?: number;
  log?: Log;
}
export interface RunResult {
  status: Checkpoint["status"];
  /** 0 complete · 3 auth blocked · 4 partial · 5 runtime */
  exitCode: 0 | 3 | 4 | 5;
  pagesThisRun: number;
  relogins: number;
  stopReason?: string;
  readiness: Readiness;
}

async function launch(cfg: CrawlerConfig, headed: boolean, log: Log): Promise<Browser> {
  const headless = !headed && cfg.browser.headless;
  const channel = cfg.browser.channel === "chromium" ? undefined : cfg.browser.channel;
  try {
    return await chromium.launch({ headless, channel });
  } catch (e) {
    if (!channel) throw e;
    log(`browser channel ${channel} unavailable, using bundled chromium`);
    return chromium.launch({ headless });
  }
}

async function lockDir(dir: string): Promise<() => Promise<void>> {
  await mkdir(dir, { recursive: true });
  const file = path.join(dir, "crawler.lock");
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const h = await open(file, "wx");
      await h.writeFile(String(process.pid));
      await h.close();
      return () => rm(file, { force: true });
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "EEXIST") throw e;
      const pid = Number(await readFile(file, "utf8").catch(() => "0"));
      let alive = false;
      try {
        process.kill(pid, 0);
        alive = pid !== process.pid;
      } catch {
        alive = false;
      }
      if (alive) throw new Error(`another crawler (pid ${pid}) is using ${dir}`);
      await rm(file, { force: true });
    }
  }
  throw new Error("could not acquire crawler lock");
}

export async function runScan(cfg: CrawlerConfig, opts: RunOptions = {}): Promise<RunResult> {
  const log = opts.log ?? consoleLog;
  const dir = path.resolve(cfg.output.dir);
  const priv = path.resolve(cfg.output.privateDir);
  const sessionFile = path.join(priv, "session.json");
  const release = await lockDir(priv);
  let browser: Browser | undefined;
  let state: State | undefined;
  let nav: Checkpoint["nav"] = [];
  let stopping = false;
  const onSigint = () => {
    stopping = true;
    log("SIGINT: finishing current page, then saving checkpoint");
  };
  process.once("SIGINT", onSigint);
  try {
    if (opts.fresh) await rm(path.join(dir, "pages"), { recursive: true, force: true });
    const opened = await State.open(dir, cfg, !!opts.fresh);
    state = opened.state;
    const cp = state.cp;
    log(opened.resumed ? `resuming run ${cp.runId}: ${Object.keys(cp.done).length} done, ${cp.queue.length} queued` : `new run ${cp.runId}`);

    browser = await launch(cfg, !!opts.headed, log);
    const saved = await loadSession(sessionFile);
    const ctx = await browser.newContext({
      storageState: saved?.storage,
      locale: cfg.browser.locale,
      acceptDownloads: false,
    });
    await restoreSessionStorage(ctx, saved, cfg.auth.sessionStorageKeys);
    ctx.setDefaultTimeout(15000);
    const page: Page = await ctx.newPage();
    const auth = new AuthManager(ctx, cfg, sessionFile, log);
    auth.watch(page);
    page.on("dialog", (d) => void d.dismiss().catch(() => {}));
    const newTabs: string[] = [];
    ctx.on("page", (p) => {
      if (p === page) return;
      void p
        .waitForLoadState("domcontentloaded", { timeout: 5000 })
        .catch(() => {})
        .then(() => {
          newTabs.push(p.url());
          return p.close();
        })
        .catch(() => {});
    });
    const c: Ctx = { cfg, auth, log, deadline: Date.now() + cfg.limits.pageBudgetMs };
    const startUrl = new URL(cfg.app.startPath, cfg.app.baseUrl).href;

    const captureAuthPage = async (p: Page) => {
      if (cp.done[`auth:${new URL(p.url()).pathname}`]) return;
      const u = urlKey(p.url(), cfg);
      const kb = await capturePage(p, c, { url: u.url, key: u.key, route: u.route, query: u.query }, { auth: true });
      await writePage(dir, kb);
      cp.done[`auth:${u.route}`] = { file: `pages/${kb.id}.json`, status: kb.status, at: kb.scannedAt };
      cp.authPagesDone = true;
      log(`captured auth page ${u.route}`);
    };

    /** Runs fn; whenever the session is found expired, logs in again and retries (bounded). */
    const withSession = async <T>(label: string, fn: () => Promise<T>): Promise<T> => {
      for (let i = 0; ; i++) {
        try {
          return await fn();
        } catch (e) {
          if (!(e instanceof SessionExpired) || i >= cfg.limits.maxExpiriesPerPage) throw e;
          log(`session expired during ${label}; logging in again`);
          await auth.relogin(page);
          cp.relogins = auth.relogins;
        }
      }
    };

    // --- 1. make sure we are authenticated
    if (!cp.authPagesDone) {
      const iso = await browser.newContext({ locale: cfg.browser.locale });
      try {
        const p = await iso.newPage();
        await p.goto(new URL(cfg.auth.loginPath, cfg.app.baseUrl).href, { waitUntil: "domcontentloaded" });
        await captureAuthPage(p);
      } catch (e) {
        log(`login page capture skipped: ${(e as Error).name}`);
      } finally {
        await iso.close();
      }
    }
    try {
      await navigate(page, startUrl, c);
      log("existing session is valid");
    } catch (e) {
      if (!(e instanceof SessionExpired)) throw e;
      log("no valid session; logging in");
      await auth.relogin(page, captureAuthPage);
      cp.relogins = auth.relogins;
      await navigate(page, startUrl, c);
    }
    await auth.save(page);

    // --- 2. seed + navigation discovery
    state.enqueue(startUrl, 0, "start");
    for (const s of cfg.app.seeds) state.enqueue(s, 0, "seed");
    if (cfg.probe.navigation && !cp.navigationDone) {
      log("discovering sidebar navigation");
      cp.nav = await withSession("navigation", () => discoverNavigation(page, c, startUrl));
      cp.navigationDone = true;
      for (const n of cp.nav) if (n.allowed && n.url) state.enqueue(n.url, 1, "nav");
      for (const n of cp.nav) if (n.newTab) state.enqueue(n.newTab, 1, "nav-new-tab");
      log(`navigation: ${cp.nav.length} items, ${cp.queue.length} URLs queued`);
    }
    nav = cp.nav;
    await state.save();

    // --- 3. crawl until the queue is empty
    let scanned = 0;
    while (cp.queue.length && !stopping) {
      if (opts.limit && scanned >= opts.limit) {
        cp.stopReason = `limit ${opts.limit} reached`;
        break;
      }
      const item = cp.queue[0]!;
      const u = urlKey(item.url, cfg);
      log(`[${Object.keys(cp.done).length + 1}/${Object.keys(cp.done).length + cp.queue.length}] ${item.key}`);
      try {
        const kb = await capturePage(page, c, { url: item.url, key: item.key, route: u.route, query: u.query });
        await writePage(dir, kb);
        cp.queue.shift();
        cp.done[item.key] = { file: `pages/${kb.id}.json`, status: kb.status, at: kb.scannedAt };
        scanned++;
        if (kb.redirected) {
          const fin = urlKey(kb.finalUrl, cfg);
          if (fin.key !== item.key) {
            cp.done[fin.key] = { file: `pages/${kb.id}.json`, status: "alias", at: kb.scannedAt };
            const at = cp.queue.findIndex((q) => q.key === fin.key);
            if (at >= 0) cp.queue.splice(at, 1);
            if (!pathAllowed(fin.route, cfg)) cp.skipped[fin.key] = "redirect-out-of-scope";
          }
        }
        for (const l of kb.links) state.enqueue(l, item.depth + 1, item.key);
        if (scanned % 10 === 0) await auth.save(page).catch(() => {});
      } catch (e) {
        if (e instanceof AuthBlocked) throw e;
        if (e instanceof SessionExpired) {
          item.expiries++;
          if (item.expiries > cfg.limits.maxExpiriesPerPage) {
            cp.queue.shift();
            cp.failed[item.key] = { error: "SESSION_UNSTABLE", attempts: item.attempts };
          } else {
            log(`session expired on ${item.key}; logging in again (retry ${item.expiries})`);
            await auth.relogin(page);
            cp.relogins = auth.relogins;
          }
        } else {
          const msg = `${(e as Error).name}: ${(e as Error).message.split("\n")[0]}`;
          if (/Target (page, context or browser )?has been closed|Browser has been closed/i.test(msg))
            throw e;
          item.attempts++;
          log(`failed (${item.attempts}/${cfg.limits.maxAttemptsPerPage}): ${msg.slice(0, 160)}`);
          if (item.attempts >= cfg.limits.maxAttemptsPerPage) {
            cp.queue.shift();
            cp.failed[item.key] = { error: msg.slice(0, 300), attempts: item.attempts };
          } else cp.queue.push(cp.queue.shift()!);
        }
      }
      await state.save();
    }

    cp.relogins = auth.relogins;
    if (stopping) cp.stopReason = "interrupted";
    cp.status = cp.queue.length ? "partial" : Object.keys(cp.failed).length ? "partial" : "complete";
    await auth.save(page).catch(() => {});
    await state.save();
    const readiness = await finalize({ dir, cfg, cp, nav });
    log(`scan ${cp.status}: ${Object.keys(cp.done).length} pages, ${cp.relogins} relogin(s), readiness ${readiness.verdict}`);
    return {
      status: cp.status,
      exitCode: cp.status === "complete" ? 0 : 4,
      pagesThisRun: scanned,
      relogins: cp.relogins,
      stopReason: cp.stopReason,
      readiness,
    };
  } catch (e) {
    if (state) {
      const blocked = e instanceof AuthBlocked;
      state.cp.status = blocked ? "auth_blocked" : "partial";
      state.cp.stopReason = (e as Error).message.split("\n")[0]!.slice(0, 200);
      await state.save().catch(() => {});
      const readiness = await finalize({ dir, cfg, cp: state.cp, nav }).catch(
        () => ({ verdict: "NOT_READY", blockers: ["finalize failed"], metrics: {} }) as Readiness,
      );
      log(`${blocked ? "STOPPED (auth)" : "STOPPED (runtime)"}: ${state.cp.stopReason}. Checkpoint kept; re-run to resume.`);
      return {
        status: state.cp.status,
        exitCode: blocked ? 3 : 5,
        pagesThisRun: 0,
        relogins: state.cp.relogins,
        stopReason: state.cp.stopReason,
        readiness,
      };
    }
    throw e;
  } finally {
    process.off("SIGINT", onSigint);
    await browser?.close().catch(() => {});
    await release();
  }
}

/** Rebuilds index/coverage/page-objects from pages already on disk. */
export async function rebuild(cfg: CrawlerConfig) {
  const dir = path.resolve(cfg.output.dir);
  const cp = await readJson<Checkpoint>(path.join(dir, ".state", "checkpoint.json"));
  if (!cp) throw new Error(`no checkpoint in ${dir}; run a scan first`);
  return finalize({ dir, cfg, cp, nav: cp.nav });
}
