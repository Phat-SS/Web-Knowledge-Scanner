import { DatabaseSync } from "node:sqlite";
import { safePath } from "./files.js";
import { privateDir } from "./lock.js";
import { fail } from "./errors.js";
import type { Progress } from "./discovery.js";
import type { Exploration } from "./explore.js";
export type Status =
  "queued" | "running" | "complete" | "partial" | "failed" | "cancelled";
export interface RecordData {
  runId: string;
  status: Status;
  code?: string;
  policy: string;
  progress: Progress;
  graph: Exploration;
  incremental: boolean;
  directory?: string;
}
export async function journal(root: string) {
  await privateDir(root);
  const db = new DatabaseSync(await safePath(root, "journal.sqlite"));
  db.exec(
    "PRAGMA busy_timeout=2000; CREATE TABLE IF NOT EXISTS runs (id TEXT PRIMARY KEY, data TEXT NOT NULL)",
  );
  const save = db.prepare(
    "INSERT INTO runs VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data",
  );
  const select = db.prepare("SELECT data FROM runs WHERE id=?");
  const find = (id: string): RecordData | undefined => {
    const row = select.get(id);
    return row && JSON.parse(String(row.data));
  };
  return {
    save(r: RecordData) {
      save.run(r.runId, JSON.stringify(r));
    },
    find,
    get(id: string): RecordData {
      return find(id) ?? fail("INVALID_CONFIG");
    },
    close: () => db.close(),
  };
}
