import { expect, test, vi } from "vitest";
import { mkdtemp, mkdir, rm, symlink } from "node:fs/promises";
import path from "node:path";
import { tmpdir } from "node:os";
import { safePath } from "../src/files.js";
import { current, openKnowledge, publish } from "../src/knowledge.js";
import { fixture } from "./app.js";
const interrupt = vi.hoisted(() => ({ pointer: "" }));
vi.mock("node:fs/promises", async (original) => {
  const fs = await original<typeof import("node:fs/promises")>();
  return {
    ...fs,
    rename: async (from: string, to: string) => {
      if (to === interrupt.pointer)
        throw new Error("simulated interruption at pointer replacement");
      return fs.rename(from, to);
    },
  };
});
test("T13 interruption between immutable revision and pointer replacement preserves readable previous bundle", async () => {
  const f = await fixture();
  try {
    const b = await openKnowledge("examples/knowledge");
    await publish(f.settings, b);
    b.index.runId = "interrupted";
    b.report.runId = "interrupted";
    interrupt.pointer = path.join(f.settings.output, "current");
    await expect(publish(f.settings, b)).rejects.toThrow(
      "simulated interruption",
    );
    expect((await current(f.settings))?.index.runId).toBe("demo-run-001");
  } finally {
    interrupt.pointer = "";
    await f.close();
  }
}, 30000);
test("T11 filesystem junction cannot escape the configured root", async () => {
  const base = await mkdtemp(path.join(tmpdir(), "wks-junction-"));
  try {
    await mkdir(path.join(base, "allowed"));
    await mkdir(path.join(base, "outside"));
    await symlink(
      path.join(base, "outside"),
      path.join(base, "allowed", "redirect"),
      process.platform === "win32" ? "junction" : "dir",
    );
    await expect(
      safePath(path.join(base, "allowed"), "redirect/file.yaml"),
    ).rejects.toThrow("POLICY_DENIED");
  } finally {
    await rm(base, { recursive: true, force: true });
  }
});
