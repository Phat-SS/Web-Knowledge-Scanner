import { z } from "zod";
import { parse } from "yaml";
import { readFile } from "node:fs/promises";
import path from "node:path";

const Target = z
  .object({
    placeholder: z.string().optional(),
    label: z.string().optional(),
    role: z.string().optional(),
    name: z.string().optional(),
    css: z.string().optional(),
    text: z.string().optional(),
    exact: z.boolean().default(true),
  })
  .refine(
    (t) =>
      [t.placeholder, t.label, t.role, t.css, t.text].filter(
        (v) => v !== undefined,
      ).length === 1,
    "target needs exactly one of placeholder|label|role|css|text",
  );

const Step = z.object({
  action: z.enum(["fill", "click", "antdSelect"]),
  target: Target,
  /** Literal text or ${env:NAME}. Never logged. */
  value: z.string().optional(),
  /** Regex tested against location.pathname; step is skipped when it does not match. */
  onlyOnPath: z.string().optional(),
  optional: z.boolean().default(false),
  waitMs: z.number().int().positive().default(15000),
});

export const CrawlerConfig = z.object({
  scope: z.string().min(1),
  app: z.object({
    baseUrl: z.string().url(),
    startPath: z.string().default("/"),
    allowedPathPrefixes: z.array(z.string()).min(1),
    deniedPathPrefixes: z.array(z.string()).default([]),
    seeds: z.array(z.string()).default([]),
    /** JSON file holding an array of route strings (path + optional query). */
    seedsFile: z.string().optional(),
    semanticQueryKeys: z.array(z.string()).default([]),
    maxPerTemplate: z.number().int().min(1).default(1),
  }),
  auth: z.object({
    loginPath: z.string(),
    loginPathPrefixes: z.array(z.string()).default(["/auth/"]),
    emailEnv: z.string().default("WKS_EMAIL"),
    passwordEnv: z.string().default("WKS_PASSWORD"),
    steps: z.array(Step).min(1),
    /** CSS visible only when authenticated. */
    successMarker: z.string(),
    /** CSS visible only on a login / expired-session screen. */
    loggedOutMarkers: z.array(z.string()).default([]),
    /** A 401 from one of these origins marks the session as expired. */
    unauthorizedApiOrigins: z.array(z.string()).default([]),
    sessionStorageKeys: z.array(z.string()).default([]),
    loginTimeoutMs: z.number().int().positive().default(60000),
    maxLoginAttemptsInRow: z.number().int().min(1).default(3),
    maxReloginsPerRun: z.number().int().min(1).default(50),
  }),
  limits: z
    .object({
      maxPages: z.number().int().positive().default(400),
      maxDepth: z.number().int().min(0).default(3),
      maxAttemptsPerPage: z.number().int().min(1).default(3),
      maxExpiriesPerPage: z.number().int().min(1).default(5),
      pageBudgetMs: z.number().int().positive().default(150000),
      navigationTimeoutMs: z.number().int().positive().default(60000),
      settleMs: z.number().int().positive().default(350),
      spinnerSelector: z.string().default(".ant-spin-spinning"),
      maxElementsPerState: z.number().int().positive().default(700),
      maxOptionsPerSelect: z.number().int().positive().default(40),
      maxSelectsPerState: z.number().int().min(0).default(15),
      maxTabsPerPage: z.number().int().min(0).default(12),
      maxOpenersPerPage: z.number().int().min(0).default(12),
      maxMenusPerPage: z.number().int().min(0).default(6),
    })
    .prefault({}),
  probe: z
    .object({
      navigation: z.boolean().default(true),
      tabs: z.boolean().default(true),
      selects: z.boolean().default(true),
      dialogs: z.boolean().default(true),
      menus: z.boolean().default(true),
      /** Keep dropdown option labels (PII-masked). Counts only when false. */
      optionLabels: z.boolean().default(true),
      /** Buttons whose name matches may be clicked ONLY to open an overlay; nothing inside is ever submitted. */
      openerPatterns: z
        .array(z.string())
        .default([
          "^(\\+\\s*)?(create|add|new|filter|filters|edit|setup|set up|configure|import|upload|select|choose|manage|view|preview|more)\\b",
        ]),
      /** Always wins over openerPatterns. */
      denyPatterns: z
        .array(z.string())
        .default([
          "delete|remove|send|submit|save|confirm|approve|reject|publish|launch|pay|logout|log out|sign out|archive|disconnect|reset|clear|export|download|deactivate|terminate|cancel|discard|merge|sync|connect|activate|stop|pause|resume|retry",
        ]),
    })
    .prefault({}),
  browser: z
    .object({
      channel: z.enum(["chromium", "chrome", "msedge"]).default("chromium"),
      headless: z.boolean().default(true),
      locale: z.string().default("en-AU"),
    })
    .prefault({}),
  output: z
    .object({
      dir: z.string(),
      privateDir: z.string().default(".wks/private/crawler"),
    })
    .prefault({ dir: "knowledge/kb" }),
});
export type CrawlerConfig = z.infer<typeof CrawlerConfig>;

export async function loadCrawlerConfig(file: string): Promise<CrawlerConfig> {
  const raw = parse(await readFile(file, "utf8"), { uniqueKeys: true });
  const cfg = CrawlerConfig.parse(raw);
  if (cfg.app.seedsFile) {
    const seeds = JSON.parse(
      await readFile(path.resolve(path.dirname(file), cfg.app.seedsFile), "utf8"),
    ) as unknown;
    if (!Array.isArray(seeds) || seeds.some((s) => typeof s !== "string"))
      throw new Error("seedsFile must be a JSON array of strings");
    cfg.app.seeds = [...new Set([...cfg.app.seeds, ...(seeds as string[])])];
  }
  return cfg;
}

/** ${env:NAME} expansion. Throws if the variable is unset. */
export function expand(value: string): string {
  return value.replace(/\$\{env:([A-Za-z0-9_]+)\}/g, (_m, name: string) => {
    const v = process.env[name];
    if (v === undefined || v === "") throw new MissingEnv(name);
    return v;
  });
}
export class MissingEnv extends Error {
  constructor(readonly variable: string) {
    super(`environment variable ${variable} is not set`);
    this.name = "MissingEnv";
  }
}
