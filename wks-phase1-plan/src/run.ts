import { randomUUID } from "node:crypto";
import { openBrowser } from "./browser.js";
import { visitProtected } from "./auth.js";
import { crawl, initial } from "./discovery.js";
import { freshGraph, explorer } from "./explore.js";
import { buildBundle, publish, current } from "./knowledge.js";
import { journal, type RecordData } from "./journal.js";
import { hash, type Settings } from "./config.js";
import { fail, codeOf } from "./errors.js";
import { routeUrl } from "./policy.js";
export function newRun(
  s: Settings,
  urls = s.config.application.seedUrls,
  incremental = false,
): RecordData {
  if (!urls.length || urls.some((u) => !routeUrl(s.config, u)))
    fail("POLICY_DENIED");
  return {
    runId: randomUUID(),
    status: "queued",
    policy: hash(s.config),
    progress: initial([...new Set(urls.map((u) => routeUrl(s.config, u)!))]),
    graph: freshGraph(),
    incremental,
  };
}
export async function execute(s: Settings, runId: string, signal: AbortSignal) {
  const run = await openBrowser(s, "reuse", runId);
  try {
    const j = await journal(s.privateRoot);
    try {
      const r = j.get(runId);
      if (r.policy !== hash(s.config)) fail("POLICY_DENIED");
      if (
        r.directory &&
        ["partial", "complete"].includes(r.status) &&
        !r.progress.queue.length
      )
        return r;
      const checkpoint = () => j.save(r);
      // An interrupted intent may already have fired. Its key stays in attempts.
      if (r.graph.pending) {
        r.progress.issues.push("uncertain_action_not_replayed");
        r.graph.pending = null;
      }
      r.status = "running";
      delete r.code;
      checkpoint();
      const started = Date.now();
      const timer = AbortSignal.timeout(s.config.discovery.maxRunMs),
        stop = AbortSignal.any([signal, timer]);
      const interrupt = () => {
        void run.ctx.close().catch(() => {});
      };
      stop.addEventListener("abort", interrupt, { once: true });
      try {
        if (stop.aborted) fail("CANCELLED");
        await visitProtected(run.page, s, s.config.auth.checkUrl);
        const previous = await current(s);
        const published = previous && j.find(previous.index.runId);
        const samePolicy = published?.policy === r.policy;
        if (samePolicy) r.progress.completed ??= published.progress.completed;
        // Revalidate previously observed transition neighbours only when route
        // discovery is enabled and the concrete route is still approved.
        if (
          r.incremental &&
          previous &&
          s.config.discovery.followDiscoveredRoutes &&
          !r.progress.done.length
        ) {
          const seeds = new Set(r.progress.queue.map((i) => i.url));
          const sourcePages = new Set(
            previous.pages.filter((p) => seeds.has(p.url)).map((p) => p.pageId),
          );
          const states = new Map(
            previous.states.map((state) => [state.stateId, state]),
          );
          for (const edge of previous.transitions.edges) {
            if (
              edge.status !== "observed" ||
              !edge.toStateId ||
              !sourcePages.has(states.get(edge.fromStateId)?.pageId ?? "")
            )
              continue;
            const dest = previous.pages.find(
              (p) => p.pageId === states.get(edge.toStateId!)?.pageId,
            )?.url;
            if (
              !dest ||
              new URL(dest).pathname.includes(":") ||
              !routeUrl(s.config, dest) ||
              seeds.has(dest)
            )
              continue;
            if (r.progress.queue.length >= s.config.discovery.maxPages) {
              r.progress.issues.push("frontier_cap");
              break;
            }
            seeds.add(dest);
            r.progress.queue.push({ url: dest, depth: 1 });
          }
        }
        const explore = explorer(
          run,
          s,
          r.progress,
          r.graph,
          stop,
          checkpoint,
          runId,
        );
        await crawl(
          run,
          s,
          r.progress,
          stop,
          checkpoint,
          explore,
          runId,
          r.incremental,
        );
        if (stop.aborted) fail("CANCELLED");
        if (!r.progress.captures.length && !(previous && r.progress.skipped))
          fail("RUNTIME_ERROR");
        const b = buildBundle(
          s,
          runId,
          r.progress,
          r.graph,
          samePolicy || r.incremental || r.progress.issues.length
            ? previous
            : undefined,
        );
        b.report.counts.scanDurationMs = Date.now() - started;
        r.directory = await publish(s, b);
        r.status = b.report.status;
        checkpoint();
      } catch (e) {
        delete r.progress.activePage;
        r.code = signal.aborted
          ? "CANCELLED"
          : timer.aborted
            ? "LIMIT"
            : codeOf(e);
        r.status = signal.aborted
          ? "cancelled"
          : timer.aborted
            ? "partial"
            : "failed";
        checkpoint();
      } finally {
        stop.removeEventListener("abort", interrupt);
      }
      return r;
    } finally {
      j.close();
    }
  } finally {
    await run.close();
  }
}
