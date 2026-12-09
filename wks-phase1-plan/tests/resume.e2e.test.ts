import { expect, test } from "vitest";
import { fixture, credentials } from "./app.js";
import { authenticate } from "../src/auth.js";
import { newRun, execute } from "../src/run.js";
import { journal } from "../src/journal.js";
import { current, diff } from "../src/knowledge.js";
test("T12/T16 reopen journal, interrupted intent, resume, stable incremental and changed component", async () => {
  const f = await fixture();
  credentials();
  const s = f.settings;
  try {
    expect((await authenticate(s, "auto")).status).toBe("verified");
    const r = newRun(s);
    r.graph.pending = "uncertain";
    r.graph.attempts.push("uncertain");
    const j = await journal(s.privateRoot);
    j.save(r);
    j.close();
    const cancel = await execute(s, r.runId, AbortSignal.abort());
    expect(cancel.status).toBe("cancelled");
    const result = await execute(s, r.runId, new AbortController().signal);
    expect(result.status).toBe("partial");
    expect(result.progress.issues).toContain("uncertain_action_not_replayed");
    const a = await current(s);
    expect(a).toBeTruthy();
    const again = async () => {
      const rec = newRun(s, undefined, true),
        j = await journal(s.privateRoot);
      j.save(rec);
      j.close();
      await execute(s, rec.runId, new AbortController().signal);
      return (await current(s))!;
    };
    const same = await again();
    expect(diff(a!, same).added).toEqual([]);
    expect(same.states.length).toBe(a!.states.length);
    f.rename();
    const changed = await again();
    expect(diff(same, changed).added).toHaveLength(1);
    expect(changed.report.limitations).toContain("retained_not_observed");
  } finally {
    await f.close();
  }
});
