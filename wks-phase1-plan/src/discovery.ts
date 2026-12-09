import type { Settings } from "./config.js";
import type { BrowserRun } from "./browser.js";
import { visitProtected, checkPage } from "./auth.js";
import { capture, ready, type Capture } from "./capture.js";
import { routeUrl } from "./policy.js";
import { fail, codeOf } from "./errors.js";
import { pino } from "pino";
export interface Item {
  url: string;
  depth: number;
}
export interface Progress {
  queue: Item[];
  done: string[];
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
  onState: (x: Capture, item: Item) => Promise<void> = async () => {},
  runId = "local",
) {
  const c = s.config,
    until = Date.now() + c.discovery.maxRunMs;
  const log = pino(
    { level: c.output.logLevel, base: undefined },
    process.stderr,
  );
  while (p.queue.length) {
    if (signal.aborted) fail("CANCELLED");
    if (Date.now() >= until || p.done.length >= c.discovery.maxPages) {
      p.issues.push("page_or_time_cap");
      break;
    }
    const item = p.queue[0],
      url = routeUrl(c, item.url);
    if (!url) fail("POLICY_DENIED");
    if (!p.done.includes(url)) {
      const start = Date.now();
      let result = "captured",
        stateId: string | undefined;
      try {
        await visitProtected(run.page, s, url);
        await ready(run.page, c);
        await checkPage(run.page, s);
        const x = await capture(run.page, c);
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
        if (c.discovery.followDiscoveredRoutes)
          for (const link of x.links) {
            if (p.done.includes(link) || p.queue.some((i) => i.url === link))
              continue;
            if (
              item.depth >= c.discovery.maxDepth ||
              p.queue.length >= c.discovery.maxPages
            )
              p.issues.push("frontier_cap");
            else p.queue.push({ url: link, depth: item.depth + 1 });
          }
        await onState(x, item);
      } catch (e) {
        const code = codeOf(e);
        if (signal.aborted) fail("CANCELLED");
        if (code === "AUTH_REQUIRED" || code === "CANCELLED") throw e;
        p.issues.push(code);
        result = code;
      }
      log.info({
        event: "scan_state",
        runId,
        stateId,
        tabId: run.tabs.entries.get(run.page)?.id,
        durationMs: Date.now() - start,
        result,
      });
      p.done.push(url);
    }
    p.queue.shift();
    onCheckpoint();
  }
  p.issues = [...new Set([...p.issues, ...run.issues])];
  return p;
}
