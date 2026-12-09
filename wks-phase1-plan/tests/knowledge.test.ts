import { test, expect } from "vitest";
import {
  openKnowledge,
  validateBundle,
  publish,
  current,
  diff,
} from "../src/knowledge.js";
import { fixture } from "./app.js";
import { safePath } from "../src/files.js";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
test("T11/T13 published checksum, cross refs, traversal, preserve last good", async () => {
  const f = await fixture();
  try {
    const b = await openKnowledge("examples/knowledge");
    const dest = await publish(f.settings, b);
    const old = await readFile(path.join(f.settings.output, "current"), "utf8");
    const bad = structuredClone(b);
    bad.transitions.edges[0].toStateId = "absent";
    await expect(publish(f.settings, bad)).rejects.toThrow("INVALID_KNOWLEDGE");
    expect(
      await readFile(path.join(f.settings.output, "current"), "utf8"),
    ).toBe(old);
    expect((await current(f.settings))?.states.length).toBe(3);
    const invalid = structuredClone(b);
    invalid.states[0].elements[0].preferredLocatorId = "missing";
    expect(() => validateBundle(invalid)).toThrow();
    await expect(safePath(dest, "../session.json")).rejects.toThrow();
    expect(diff(b, b).added).toEqual([]);
    await writeFile(path.join(dest, "report.yaml"), "invalid");
    await expect(current(f.settings)).rejects.toThrow();
  } finally {
    await f.close();
  }
}, 30000);
