import { test, expect } from "vitest";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { fixture, credentials } from "./app.js";
import { ScannerService, findElements, resolveLocator } from "../src/index.js";
import { openBrowser } from "../src/browser.js";
import { visitProtected } from "../src/auth.js";
test("T14 stdio, CLI, SDK parity on published live KB, live resolve", async () => {
  const f = await fixture();
  credentials();
  const bin = path.resolve("dist/cli/main.js");
  const cli = async (...args: string[]) =>
    JSON.parse(
      (
        await promisify(execFile)(process.execPath, [bin, ...args], {
          cwd: f.root,
        })
      ).stdout,
    );
  const client = new Client({ name: "fixture", version: "1" });
  try {
    expect(
      (await cli("auth", "login", "--mode", "auto", "--config", f.file)).status,
    ).toBe("verified");
    const s = await ScannerService.fromFile(f.file, f.root);
    const run = await s.startScan();
    expect((await s.waitForRun(run.runId)).status).toBe("partial");
    const kb = await s.knowledge();
    const [e] = findElements(kb, { name: "Filter" });
    const active = await openBrowser(f.settings, "reuse");
    try {
      await visitProtected(active.page, f.settings, f.origin + "/app");
      expect(await (await resolveLocator(active.page, e)).count()).toBe(1);
    } finally {
      await active.close();
    }
    const dir = path.join(f.settings.output, "current");
    const q = await cli("search", "--knowledge", dir, "--name", "Filter");
    expect(q.matches[0].elementId).toBe(e.elementId);
    expect((await cli("validate", "--knowledge", dir)).runId).toBe(run.runId);
    await client.connect(
      new StdioClientTransport({
        command: process.execPath,
        args: [bin, "mcp", "--config", f.file],
        cwd: f.root,
        stderr: "pipe",
      }),
    );
    expect((await client.listTools()).tools).toHaveLength(12);
    const result = await client.callTool({
      name: "wks_search_knowledge",
      arguments: { name: "Filter" },
    });
    expect(
      JSON.parse((result.content as { text: string }[])[0].text).matches[0]
        .elementId,
    ).toBe(e.elementId);
    const report = await client.callTool({
      name: "wks_get_report",
      arguments: { runId: run.runId },
    });
    expect(JSON.parse((report.content as { text: string }[])[0].text)).toEqual(
      await s.report(run.runId),
    );
  } finally {
    await client.close();
    await f.close();
  }
});
