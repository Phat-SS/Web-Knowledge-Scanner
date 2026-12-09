import path from "node:path";
import { authenticate } from "./auth.js";
import { clearAuth } from "./browser.js";
import { hash, loadConfig, scopeOf, type Settings } from "./config.js";
import { codeOf, fail } from "./errors.js";
import { journal, type RecordData } from "./journal.js";
import { openKnowledge } from "./knowledge.js";
import { execute, newRun } from "./run.js";
function summary(r: RecordData) {
  return {
    runId: r.runId,
    status: r.status,
    code: r.code,
    message: r.code ?? r.status,
    details: {
      visited: r.progress.done.length - (r.progress.skipped ?? 0),
      skipped: r.progress.skipped ?? 0,
      activePage: r.progress.activePage,
      pending: r.progress.queue.length,
      actions: r.graph.actions,
      limitations: [...new Set(r.progress.issues)],
      directory: r.directory,
    },
  };
}
type Summary = ReturnType<typeof summary>;
export class ScannerService {
  private tasks = new Map<
    string,
    { abort: AbortController; promise: Promise<Summary> }
  >();
  constructor(private readonly settings: Settings) {}
  static async fromFile(file: string, root?: string) {
    return new ScannerService(await loadConfig(file, root));
  }
  login(input: { mode: "auto" | "manual" }) {
    return authenticate(this.settings, input.mode);
  }
  verifyAuth() {
    return authenticate(this.settings, "reuse");
  }
  clearAuth() {
    return clearAuth(this.settings);
  }
  private async record(id: string) {
    const j = await journal(this.settings.privateRoot);
    try {
      return j.get(id);
    } finally {
      j.close();
    }
  }
  private launch(record: RecordData) {
    const { runId } = record,
      abort = new AbortController();
    const promise = execute(this.settings, runId, abort.signal)
      .then(summary)
      .catch(async (error) => {
        const code = codeOf(error);
        if (code === "WKS_PROFILE_BUSY") {
          const latest = await this.record(runId);
          if (latest.status === "running")
            return { ...summary(latest), code, message: code };
        }
        const j = await journal(this.settings.privateRoot);
        try {
          record.status = "failed";
          record.code = code;
          j.save(record);
        } finally {
          j.close();
        }
        return summary(record);
      })
      .finally(() => this.tasks.delete(runId));
    this.tasks.set(runId, { abort, promise });
    return { runId };
  }
  async startScan(input: { seedUrls?: string[]; incremental?: boolean } = {}) {
    const record = newRun(this.settings, input.seedUrls, input.incremental);
    const j = await journal(this.settings.privateRoot);
    try {
      j.save(record);
    } finally {
      j.close();
    }
    return this.launch(record);
  }
  async resume(runId: string) {
    if (this.tasks.has(runId)) return { runId };
    const record = await this.record(runId);
    if (record.policy !== hash(this.settings.config)) fail("POLICY_DENIED");
    return this.launch(record);
  }
  async status(runId: string) {
    return summary(await this.record(runId));
  }
  async waitForRun(runId: string) {
    return this.tasks.get(runId)?.promise ?? this.status(runId);
  }
  async cancel(runId: string) {
    this.tasks.get(runId)?.abort.abort();
    return this.waitForRun(runId);
  }
  async close() {
    for (const task of this.tasks.values()) task.abort.abort();
    await Promise.all([...this.tasks.values()].map((t) => t.promise));
  }
  async knowledge() {
    const b = await openKnowledge(path.join(this.settings.output, "current"));
    if (hash(b.index.scope) !== hash(scopeOf(this.settings.config)))
      fail("POLICY_DENIED");
    return b;
  }
  async report(id: string) {
    const r = await this.record(id);
    return r.directory && ["complete", "partial"].includes(r.status)
      ? (await openKnowledge(r.directory)).report
      : summary(r);
  }
}
