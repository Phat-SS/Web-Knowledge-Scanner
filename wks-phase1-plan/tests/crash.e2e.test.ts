import { test, expect } from "vitest";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { stringify } from "yaml";
import { fixture, credentials } from "./app.js";
import { serve } from "./fixture.js";
import { authenticate, visitProtected } from "../src/auth.js";
import { openBrowser } from "../src/browser.js";
import { capture } from "../src/capture.js";
import { ScannerService } from "../src/service.js";
test("T12 terminate CLI after an approved action reaches fixture, resume once in another process owner", async () => {
  let observations = 0;
  let notify!: () => void;
  const seen = new Promise<void>((resolve) => {
    notify = resolve;
  });
  const api = await serve((_req, res) => {
    observations++;
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.end("{}");
    notify();
  });
  const f = await fixture((p) =>
    p === "/app/crash"
      ? `<button data-testid="inspect" onclick="fetch('${api.origin}/read').then(()=>document.body.setAttribute('aria-busy','true'))">Inspect</button>`
      : undefined,
  );
  const s = f.settings,
    c = s.config;
  credentials();
  try {
    expect((await authenticate(s, "auto")).status).toBe("verified");
    const url = f.origin + "/app/crash";
    const r = await openBrowser(s, "reuse");
    try {
      await visitProtected(r.page, s, url);
      const x = await capture(r.page, c);
      c.discovery.actionRules = [
        {
          route: "/app/crash",
          stateId: x.state.stateId,
          strategy: "testId",
          value: "inspect",
          action: "click",
          intent: "inspect",
        },
      ];
    } finally {
      await r.close();
    }
    c.discovery.exploreActions = true;
    c.application.seedUrls = [url];
    c.security.allowedReadRequests.push({
      origin: api.origin,
      path: "/read",
      method: "GET",
    });
    await writeFile(f.file, stringify(c));
    const child = spawn(
      process.execPath,
      [path.resolve("dist/cli/main.js"), "scan", "--config", f.file],
      { cwd: f.root, stdio: ["ignore", "pipe", "pipe"], windowsHide: true },
    );
    let logs = "";
    child.stderr.on("data", (part) => {
      logs += part;
    });
    let stdout = "";
    child.stdout.on("data", (part) => {
      stdout += part;
    });
    const closed = once(child, "close");
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        seen,
        closed.then(() => {
          throw Error("worker exited before intent");
        }),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(Error("missing action")), 20000);
        }),
      ]);
    } finally {
      clearTimeout(timer);
      child.kill();
      await closed;
    }
    const event = logs
      .split(/\r?\n/)
      .filter((line) => line.startsWith("{"))
      .map((line) => JSON.parse(line))
      .find((e) => e.event === "action_intent");
    expect(event?.runId).toBeTruthy();
    const service = await ScannerService.fromFile(f.file, f.root);
    await service.resume(event.runId);
    const result = await service.waitForRun(event.runId);
    expect(result.status).toBe("partial");
    expect(result.details.limitations).toContain(
      "uncertain_action_not_replayed",
    );
    expect(observations).toBe(1);
    expect(
      logs + stdout + JSON.stringify(await service.knowledge()),
    ).not.toMatch(
      /Fixture-Password|fixture@example|FixtureCookie|Fixture-Field-Secret/,
    );
  } finally {
    await f.close();
    await api.close();
  }
});
