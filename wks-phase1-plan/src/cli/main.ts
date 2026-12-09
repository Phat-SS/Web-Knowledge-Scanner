#!/usr/bin/env node
import { Command } from "commander";
import { ScannerService } from "../service.js";
import { openKnowledge, diff, findElements } from "../knowledge.js";
import { codeOf, fail } from "../errors.js";
import { stdio } from "../mcp.js";
const program = new Command("wks")
  .version("1.0.0")
  .exitOverride()
  .configureOutput({ outputError: () => {} });
const configured = (c: Command) =>
  c.option("--config <file>", "scanner config", "config/scanner.local.yaml");
const service = (o: { config: string }) => ScannerService.fromFile(o.config);
const write = (x: unknown) => process.stdout.write(JSON.stringify(x) + "\n");
function exit(code?: string, status?: string) {
  if (code === "INVALID_CONFIG" || code === "INVALID_KNOWLEDGE") return 2;
  if (code?.startsWith("AUTH_")) return 3;
  if (
    code === "POLICY_DENIED" ||
    code === "WKS_PROFILE_BUSY" ||
    code === "ACCESS_DENIED"
  )
    return 6;
  if (status === "partial" || status === "cancelled" || code === "LIMIT")
    return 4;
  if (code || status === "failed") return 5;
  return 0;
}
const auth = program.command("auth");
configured(auth.command("login"))
  .requiredOption("--mode <mode>")
  .action(async (o) => {
    if (!["manual", "auto"].includes(o.mode)) fail("INVALID_CONFIG");
    const r = await (await service(o)).login({ mode: o.mode });
    write(r);
    process.exitCode = exit(r.code, r.status);
  });
configured(auth.command("verify")).action(async (o) => {
  const r = await (await service(o)).verifyAuth();
  write(r);
  process.exitCode = exit(r.code, r.status);
});
configured(auth.command("clear")).action(async (o) => {
  await (await service(o)).clearAuth();
  write({ status: "cleared" });
});
configured(program.command("scan"))
  .option("--seed <url...>")
  .option("--resume <id>")
  .option("--incremental")
  .action(async (o) => {
    const s = await service(o);
    const { runId } = o.resume
      ? await s.resume(o.resume)
      : await s.startScan({ seedUrls: o.seed, incremental: o.incremental });
    const stop = () => {
      void s.cancel(runId);
    };
    process.once("SIGINT", stop);
    try {
      const r = await s.waitForRun(runId);
      write(r);
      process.exitCode = exit(r.code, r.status);
    } finally {
      process.off("SIGINT", stop);
    }
  });
configured(program.command("report"))
  .requiredOption("--run <id>")
  .action(async (o) => {
    write(await (await service(o)).report(o.run));
  });
program
  .command("validate")
  .requiredOption("--knowledge <directory>")
  .action(async (o) => {
    const b = await openKnowledge(o.knowledge);
    write({ status: "valid", runId: b.index.runId });
  });
program
  .command("search")
  .requiredOption("--knowledge <directory>")
  .requiredOption("--name <name>")
  .option("--page <id>")
  .option("--state <id>")
  .action(async (o) => {
    const matches = findElements(await openKnowledge(o.knowledge), {
      name: o.name,
      pageId: o.page,
      stateId: o.state,
    });
    write({
      status:
        matches.length > 1 ? "ambiguous" : matches.length ? "found" : "missing",
      matches,
    });
  });
program
  .command("diff")
  .requiredOption("--from <directory>")
  .requiredOption("--to <directory>")
  .action(async (o) => {
    write(diff(await openKnowledge(o.from), await openKnowledge(o.to)));
  });
configured(program.command("mcp")).action(async (o) => stdio(await service(o)));
try {
  await program.parseAsync();
} catch (e) {
  if (
    typeof e === "object" &&
    e !== null &&
    "exitCode" in e &&
    e.exitCode === 0
  )
    process.exitCode = 0;
  else {
    const code =
      typeof e === "object" &&
      e !== null &&
      "code" in e &&
      String(e.code).startsWith("commander.")
        ? "INVALID_CONFIG"
        : codeOf(e);
    write({ status: "failed", code, message: code, details: {} });
    process.exitCode = exit(code);
  }
}
