import path from "node:path";
import { randomUUID } from "node:crypto";
import type { CrawlerConfig } from "./config.js";
import { readJson, urlKey, writeAtomic, pathAllowed } from "./util.js";

export interface NavItem {
  label: string;
  parents: string[];
  expandable: boolean;
  url: string | null;
  allowed: boolean;
  newTab?: string;
}
export interface QueueItem {
  url: string;
  key: string;
  template: string;
  depth: number;
  source: string;
  attempts: number;
  expiries: number;
}
export interface Checkpoint {
  schema: "wks-crawler-state/1";
  runId: string;
  scope: string;
  startedAt: string;
  updatedAt: string;
  status: "running" | "complete" | "partial" | "auth_blocked";
  queue: QueueItem[];
  done: Record<string, { file: string; status: string; at: string }>;
  failed: Record<string, { error: string; attempts: number }>;
  skipped: Record<string, string>;
  templates: Record<string, string[]>;
  navigationDone: boolean;
  nav: NavItem[];
  authPagesDone: boolean;
  relogins: number;
  stopReason?: string;
}

export class State {
  constructor(
    readonly file: string,
    readonly cp: Checkpoint,
    private cfg: CrawlerConfig,
  ) {}

  static async open(
    dir: string,
    cfg: CrawlerConfig,
    fresh: boolean,
  ): Promise<{ state: State; resumed: boolean }> {
    const file = path.join(dir, ".state", "checkpoint.json");
    const old = fresh ? undefined : await readJson<Checkpoint>(file);
    if (old && old.schema === "wks-crawler-state/1" && old.status !== "complete") {
      old.status = "running";
      return { state: new State(file, old, cfg), resumed: true };
    }
    const now = new Date().toISOString();
    const cp: Checkpoint = {
      schema: "wks-crawler-state/1",
      runId: randomUUID(),
      scope: cfg.scope,
      startedAt: now,
      updatedAt: now,
      status: "running",
      queue: [],
      done: {},
      failed: {},
      skipped: {},
      templates: {},
      navigationDone: false,
      nav: [],
      authPagesDone: false,
      relogins: 0,
    };
    return { state: new State(file, cp, cfg), resumed: false };
  }

  /** Returns true when the URL was newly queued. */
  enqueue(raw: string, depth: number, source: string, front = false): boolean {
    let k;
    try {
      k = urlKey(raw, this.cfg);
    } catch {
      return false;
    }
    if (new URL(k.url).origin !== new URL(this.cfg.app.baseUrl).origin) return false;
    if (!pathAllowed(k.route, this.cfg)) return false;
    if (depth > this.cfg.limits.maxDepth) return false;
    const { cp } = this;
    if (cp.done[k.key] || cp.failed[k.key] || cp.skipped[k.key]) return false;
    if (cp.queue.some((q) => q.key === k.key)) return false;
    const concrete = k.template !== k.key;
    if (concrete) {
      const seen = (cp.templates[k.template] ??= []);
      if (seen.length >= this.cfg.app.maxPerTemplate) {
        if (!seen.includes(k.key)) seen.push(k.key);
        cp.skipped[k.key] = `template:${k.template}`;
        return false;
      }
      seen.push(k.key);
    }
    if (Object.keys(cp.done).length + cp.queue.length >= this.cfg.limits.maxPages)
      return false;
    const item: QueueItem = {
      url: k.url,
      key: k.key,
      template: k.template,
      depth,
      source,
      attempts: 0,
      expiries: 0,
    };
    if (front) cp.queue.unshift(item);
    else cp.queue.push(item);
    return true;
  }

  async save() {
    this.cp.updatedAt = new Date().toISOString();
    await writeAtomic(this.file, JSON.stringify(this.cp));
  }
}
