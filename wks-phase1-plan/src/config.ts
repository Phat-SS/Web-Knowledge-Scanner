import { readFileSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { Ajv2020 } from "ajv/dist/2020.js";
import { isAlias, parseDocument, visit } from "yaml";
import { routeUrl } from "./policy.js";
import { fail } from "./errors.js";
import { limitedRead, safePath } from "./files.js";
import type { Config, Doc } from "./contracts.js";
const ajv = new Ajv2020({ strictRequired: false, allowUnionTypes: true });
function schema(name: string) {
  return JSON.parse(
    readFileSync(
      new URL("../schemas/" + name + ".schema.json", import.meta.url),
      "utf8",
    ),
  );
}
const configSchema = ajv.compile<Config>(schema("config"));
export const knowledgeSchema = ajv.compile<Doc>(schema("knowledge"));
export function parseYaml(input: string): unknown {
  if (Buffer.byteLength(input) > 8 * 1024 * 1024) fail("INVALID_KNOWLEDGE");
  const doc = parseDocument(input, {
    schema: "core",
    uniqueKeys: true,
    prettyErrors: false,
  });
  if (doc.errors.length || doc.warnings.length) fail("INVALID_KNOWLEDGE");
  visit(doc, (_, node) => {
    if (
      isAlias(node) ||
      (typeof node === "object" && node !== null && "tag" in node && node.tag)
    )
      fail("INVALID_KNOWLEDGE");
  });
  return doc.toJS({ maxAliasCount: 0 });
}
export const hash = (value: unknown) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex").slice(0, 24);
export function scopeOf(c: Config) {
  const { id: appId, environment, role, locale, accountAlias } = c.application;
  return { appId, environment, role, locale, accountAlias };
}
export async function loadConfig(file: string, root = process.cwd()) {
  let data: unknown;
  try {
    data = parseYaml(await limitedRead(file));
  } catch {
    return fail("INVALID_CONFIG");
  }
  if (!configSchema(data)) fail("INVALID_CONFIG");
  const url = (s: string) => {
    let u: URL;
    try {
      u = new URL(s);
    } catch {
      return fail("INVALID_CONFIG");
    }
    if (
      !["https:", "http:"].includes(u.protocol) ||
      u.username ||
      u.password ||
      (u.protocol === "http:" &&
        !["localhost", "127.0.0.1", "[::1]"].includes(u.hostname))
    )
      fail("INVALID_CONFIG");
    return u;
  };
  const { application: a, auth, security } = data;
  if (
    data.discovery.maxRunMs > 2_147_483_647 ||
    data.browser.timeoutMs > 2_147_483_647 ||
    data.auth.timeoutMs > 2_147_483_647
  )
    fail("INVALID_CONFIG");
  if (Object.values(scopeOf(data)).some((s) => !/^[\w.-]{1,80}$/.test(s)))
    fail("INVALID_CONFIG");
  for (const o of [
    ...a.allowedOrigins,
    ...auth.allowedLoginOrigins,
    ...security.allowedAssetOrigins,
  ])
    if (url(o).origin !== o) fail("INVALID_CONFIG");
  for (const p of [...a.allowedPathPrefixes, ...security.deniedPathPrefixes])
    if (
      !/^\/(?:[\w.-]+(?:\/[\w.-]+)*)?$/.test(p) ||
      p.includes("..") ||
      p === "/"
    )
      fail("INVALID_CONFIG");
  for (const s of [...a.seedUrls, auth.checkUrl])
    if (!a.allowedOrigins.includes(url(s).origin) || !routeUrl(data, s))
      fail("INVALID_CONFIG");
  if (
    !auth.allowedLoginOrigins.includes(url(auth.loginUrl).origin) ||
    data.browser.mode !== "launch"
  )
    fail("INVALID_CONFIG");
  if (
    auth.emailEnv === auth.passwordEnv ||
    ![auth.emailEnv, auth.passwordEnv].every((s) =>
      /^[A-Za-z_][A-Za-z0-9_]*$/.test(s),
    ) ||
    !a.seedUrls.length
  )
    fail("INVALID_CONFIG");
  for (const r of security.allowedReadRequests) {
    if (
      url(r.origin).origin !== r.origin ||
      !/^\/[\w/.-]+$/.test(r.path) ||
      !["GET", "HEAD", "POST"].includes(r.method)
    )
      fail("INVALID_CONFIG");
  }
  if (
    auth.loginUrl !== url(auth.loginUrl).href ||
    url(auth.loginUrl).search ||
    url(auth.loginUrl).hash ||
    security.screenshots ||
    security.allowExternalAI
  )
    fail("INVALID_CONFIG");
  const output = await safePath(root, data.output.root),
    privateBase = await safePath(root, data.output.privateRoot);
  const overlap = (a: string, b: string) => {
    const rel = path.relative(a, b);
    return !rel || (!rel.startsWith(".." + path.sep) && rel !== "..");
  };
  if (overlap(output, privateBase) || overlap(privateBase, output))
    fail("INVALID_CONFIG");
  return {
    config: data,
    output,
    privateRoot: path.join(privateBase, hash(scopeOf(data))),
  };
}
export type Settings = Awaited<ReturnType<typeof loadConfig>> & {
  blockServiceWorkers?: boolean;
  allowApiRead?: (url: URL, method: string) => boolean;
};
