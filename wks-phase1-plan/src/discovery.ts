import { hash, type Settings } from "./config.js";
import type { BrowserRun } from "./browser.js";
import { visitProtected, checkPage } from "./auth.js";
import { capture, ready, type Capture } from "./capture.js";
import { publicRoute, routeUrl } from "./policy.js";
import { fail, codeOf } from "./errors.js";
import { pino } from "pino";
export interface Item {
  url: string;
  depth: number;
}
export interface Progress {
  queue: Item[];
  done: string[];
  completed?: Record<string, { links: Item[]; issues: string[] }>;
  skipped?: number;
  activePage?: string;
  captures: Capture[];
  issues: string[];
}
export const initial = (urls: string[]): Progress => ({
  queue: urls.map((url) => ({ url, depth: 0 })),
  done: [],
  captures: [],
  issues: [],
});
export async function crawl(
  run: BrowserRun,
  s: Settings,
  p: Progress,
  signal: AbortSignal,
  onCheckpoint: () => void = () => {},
  onState: (
    x: Capture,
    item: Item,
    remember: (url: string, depth: number) => void,
  ) => Promise<void> = async () => {},
  runId = "local",
  refresh = false,
) {
  const c = s.config,
    until = Date.now() + c.discovery.maxRunMs;
  const log = pino(
    { level: c.output.logLevel, base: undefined },
    process.stderr,
  );
  const completed = (p.completed ??= {});
  let visits = 0;
  while (p.queue.length) {
    if (signal.aborted) fail("CANCELLED");
    if (Date.now() >= until) {
      p.issues.push("page_or_time_cap");
      break;
    }
    const item = p.queue[0],
      url = routeUrl(c, item.url);
    if (!url) fail("POLICY_DENIED");
    if (!p.done.includes(url)) {
      const pageId = "p-" + hash(publicRoute(c, url));
      const known = completed[url];
      if (known && !refresh) {
        p.queue.shift();
        p.done.push(url);
        p.skipped = (p.skipped ?? 0) + 1;
        p.issues.push(...known.issues);
        for (const link of known.links) {
          const depth = item.depth + link.depth;
          if (
            depth > c.discovery.maxDepth ||
            p.done.includes(link.url) ||
            p.queue.some((queued) => queued.url === link.url)
          )
            continue;
          p.queue.push({ url: link.url, depth });
        }
        log.info({ event: "scan_page", runId, pageId, result: "skipped" });
        onCheckpoint();
        continue;
      }
      if (visits >= c.discovery.maxPages) {
        p.issues.push("page_or_time_cap");
        break;
      }
      visits++;
      delete completed[url];
      p.activePage = publicRoute(c, url);
      log.info({ event: "scan_page", runId, pageId, result: "started" });
      onCheckpoint();
      const start = Date.now();
      let result = "captured",
        stateId: string | undefined;
      try {
        await visitProtected(run.page, s, url);
        await ready(run.page, c);
        await checkPage(run.page, s);
        const captureUrl = run.page.url();
        let x: Capture;
        try {
          x = await capture(run.page, c);
        } catch (error) {
          // A client-side redirect can finish while the passive inventory is running.
          const landing = run.page.url();
          if (signal.aborted || landing === captureUrl || !routeUrl(c, landing))
            throw error;
          await checkPage(run.page, s);
          await ready(run.page, c);
          await checkPage(run.page, s);
          x = await capture(run.page, c);
        }
        await checkPage(run.page, s);
        stateId = x.state.stateId;
        if (run.issues.size) {
          x.state.coverage = "partial";
          x.issues.push(...run.issues);
        }
        const saved = p.captures.findIndex((t) => t.state.stateId === stateId);
        if (saved < 0) p.captures.push(x);
        else p.captures[saved] = x;
        p.issues.push(...x.issues);
        const menuRules = c.discovery.exploreActions
          ? c.discovery.actionRules.filter(
              (rule) =>
                rule.intent === "discover_route" &&
                rule.action === "click" &&
                rule.stateId === x.state.stateId &&
                rule.route === new URL(url).pathname,
            ).length
          : 0;
        const queueLimit =
          c.discovery.maxPages + Math.min(menuRules, c.discovery.maxActions);
        const links = new Map<string, number>();
        const remember = (link: string, depth: number) => {
          links.set(
            link,
            Math.min(depth - item.depth, links.get(link) ?? Infinity),
          );
          if (
            p.done.includes(link) ||
            p.queue.some((queued) => queued.url === link)
          )
            return;
          if (
            depth > c.discovery.maxDepth ||
            p.queue.length - 1 >= queueLimit
          ) {
            p.issues.push("frontier_cap");
            return;
          }
          p.queue.push({ url: link, depth });
        };
        if (c.discovery.followDiscoveredRoutes)
          for (const link of x.links) remember(link, item.depth + 1);
        const beforeExplore = p.issues.length;
        await onState(x, item, remember);
        const menuIssues = p.issues.slice(beforeExplore);
        if (
          menuIssues.every(
            (issue) => issue === "menu_destination_out_of_scope",
          ) &&
          !signal.aborted
        )
          completed[url] = {
            links: Array.from(links, ([url, depth]) => ({ url, depth })),
            issues: [...new Set([...x.issues, ...menuIssues])],
          };
      } catch (e) {
        const code = codeOf(e);
        if (signal.aborted) fail("CANCELLED");
        if (code === "AUTH_REQUIRED" || code === "CANCELLED") throw e;
        p.issues.push(code);
        result = code;
      }
      log.info({
        event: "scan_state",
        pageId,
        runId,
        stateId,
        tabId: run.tabs.entries.get(run.page)?.id,
        durationMs: Date.now() - start,
        result,
      });
      p.done.push(url);
    }
    delete p.activePage;
    p.queue.shift();
    onCheckpoint();
  }
  p.issues = [...new Set([...p.issues, ...run.issues])];
  return p;
}
