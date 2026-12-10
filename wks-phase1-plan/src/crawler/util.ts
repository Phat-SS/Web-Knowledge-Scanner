import { mkdir, rename, writeFile, readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import type { CrawlerConfig } from "./config.js";

export type Log = (message: string) => void;
export const consoleLog: Log = (m) =>
  process.stderr.write(`[${new Date().toISOString().slice(11, 19)}] ${m}\n`);

export async function writeAtomic(file: string, data: string) {
  await mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${randomUUID()}.tmp`;
  await writeFile(tmp, data, "utf8");
  await rename(tmp, file);
}
export async function readJson<T>(file: string): Promise<T | undefined> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw e;
  }
}

export const slug = (s: string) =>
  s
    .replace(/^\/+/, "")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 110) || "root";

export const pascal = (s: string) =>
  s
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0]!.toUpperCase() + w.slice(1))
    .join("");
export const camel = (s: string) => {
  const p = pascal(s);
  return p ? p[0]!.toLowerCase() + p.slice(1) : "";
};

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
/** /customers/123/edit -> /customers/{n}/edit, uuid/hex24 -> {id}. */
export function templatePath(pathname: string): string {
  return pathname
    .replace(UUID, "{id}")
    .replace(/\/[0-9a-f]{24}(?=\/|$)/gi, "/{id}")
    .replace(/\/\d+(?=\/|$)/g, "/{n}");
}

export interface UrlKey {
  /** Concrete identity: origin + path + semantic query. */
  key: string;
  /** Same but with ids templated; used to cap record pages. */
  template: string;
  route: string;
  query: string;
  url: string;
}
export function urlKey(raw: string, cfg: CrawlerConfig, base?: string): UrlKey {
  const u = new URL(raw, base ?? cfg.app.baseUrl);
  const kept = [...u.searchParams]
    .filter(([k]) => cfg.app.semanticQueryKeys.includes(k))
    .sort(([a], [b]) => a.localeCompare(b));
  const query = new URLSearchParams(kept).toString();
  const route = u.pathname.length > 1 ? u.pathname.replace(/\/+$/, "") : "/";
  return {
    key: route + (query ? "?" + query : ""),
    template: templatePath(route) + (query ? "?" + query : ""),
    route,
    query,
    url: u.origin + u.pathname + u.search,
  };
}

export function pathAllowed(pathname: string, cfg: CrawlerConfig): boolean {
  const norm = (p: string) => p.replace(/\/+$/, "") || "/";
  const hit = (prefix: string) => {
    const x = norm(prefix),
      p = norm(pathname);
    return p === x || p.startsWith(x + "/");
  };
  if (cfg.app.deniedPathPrefixes.some(hit)) return false;
  return cfg.app.allowedPathPrefixes.some(hit);
}
export function urlAllowed(raw: string, cfg: CrawlerConfig): boolean {
  try {
    const u = new URL(raw, cfg.app.baseUrl);
    return (
      u.origin === new URL(cfg.app.baseUrl).origin &&
      pathAllowed(u.pathname, cfg)
    );
  } catch {
    return false;
  }
}

/** Masks e-mail, phone and long digit runs found in dropdown labels. */
export function maskPII(s: string): string {
  return s
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "[email]")
    .replace(/\+?\d[\d\s().-]{7,}\d/g, "[number]");
}
export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
