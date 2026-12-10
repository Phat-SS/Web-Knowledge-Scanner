#!/usr/bin/env node
import { Command } from "commander";
import { ZodError } from "zod";
import { loadCrawlerConfig } from "./config.js";
import { rebuild, runScan } from "./run.js";

const program = new Command("wks-crawl")
  .description("Scan a logged-in web app into an AI-ready knowledge base. Re-logs in automatically when the session expires.")
  .version("1.0.0");
const cfgOption = (c: Command) =>
  c.requiredOption("--config <file>", "crawler config (YAML)");
const out = (x: unknown) => process.stdout.write(JSON.stringify(x, null, 1) + "\n");

cfgOption(program.command("scan"))
  .description("Crawl until every discovered page is captured, then stop")
  .option("--fresh", "ignore the checkpoint and start a new run")
  .option("--headed", "show the browser")
  .option("--limit <n>", "stop after N pages (checkpoint keeps the rest)", (v) => Number(v))
  .action(async (o: { config: string; fresh?: boolean; headed?: boolean; limit?: number }) => {
    const cfg = await loadCrawlerConfig(o.config);
    const r = await runScan(cfg, { fresh: o.fresh, headed: o.headed, limit: o.limit });
    out({
      status: r.status,
      pagesThisRun: r.pagesThisRun,
      relogins: r.relogins,
      stopReason: r.stopReason ?? null,
      readiness: r.readiness.verdict,
      blockers: r.readiness.blockers,
      metrics: r.readiness.metrics,
    });
    process.exitCode = r.exitCode;
  });

cfgOption(program.command("finalize"))
  .description("Rebuild index, coverage, page objects and guides from pages already scanned")
  .action(async (o: { config: string }) => {
    const r = await rebuild(await loadCrawlerConfig(o.config));
    out(r);
    process.exitCode = r.verdict === "READY" ? 0 : 4;
  });

try {
  await program.parseAsync(process.argv);
} catch (e) {
  if (e instanceof ZodError) {
    process.stderr.write("invalid config:\n" + e.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n") + "\n");
    process.exitCode = 2;
  } else {
    process.stderr.write(`${(e as Error).message}\n`);
    process.exitCode = (e as { code?: string }).code === "commander.helpDisplayed" ? 0 : 5;
  }
}
