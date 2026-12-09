import { mkdir, readFile, readdir, rename } from "node:fs/promises";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { stringify } from "yaml";
import { safePath, atomic, limitedRead, missing } from "./files.js";
import {
  knowledgeSchema,
  parseYaml,
  scopeOf,
  type Settings,
} from "./config.js";
import { fail } from "./errors.js";
import type { Doc, Kind, State, ElementInfo, Edge } from "./contracts.js";
import type { Progress } from "./discovery.js";
import type { Exploration } from "./explore.js";
const v = "1.0.0" as const;
const idPattern = /^[\w.-]{1,160}$/;
const check = (ok: unknown) => {
  if (!ok) fail("INVALID_KNOWLEDGE");
};
const unique = (xs: string[]) => new Set(xs).size === xs.length;
export interface Bundle {
  index: Kind<"index">;
  pages: Kind<"page">[];
  states: State[];
  transitions: Kind<"transitions">;
  report: Kind<"report">;
}
function documents(b: Bundle): [string, Doc][] {
  return [
    ["index.yaml", b.index],
    ...b.pages.map((p) => ["pages/" + p.pageId + ".yaml", p] as [string, Doc]),
    ...b.states.map(
      (s) => ["states/" + s.stateId + ".yaml", s] as [string, Doc],
    ),
    ["transitions.yaml", b.transitions],
    ["report.yaml", b.report],
  ];
}
function privacy(value: unknown) {
  if (typeof value === "string") {
    check(
      !/[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:bearer\s+[\w.-]+)|(?:[?&](?:access_token|password|session|token)=)|-----BEGIN .*PRIVATE KEY/i.test(
        value,
      ),
    );
  } else if (value && typeof value === "object")
    for (const [key, item] of Object.entries(value)) {
      check(
        !/^(?:password|cookie|authorization|storageState|sessionStorage|innerHTML|outerHTML|postData)$/i.test(
          key,
        ),
      );
      privacy(item);
    }
}
export function validateBundle(b: Bundle) {
  const docs = documents(b),
    files = docs.slice(1).map(([name]) => name);
  for (const [, doc] of docs) {
    check(knowledgeSchema(doc));
    privacy(doc);
  }
  check(
    b.index.kind === "index" &&
      b.report.kind === "report" &&
      b.transitions.kind === "transitions",
  );
  check(
    unique(b.index.files) &&
      b.index.files.length === files.length &&
      files.every((f) => b.index.files.includes(f)),
  );
  check(idPattern.test(b.index.runId) && b.report.runId === b.index.runId);
  const pageIds = b.pages.map((p) => p.pageId),
    stateIds = b.states.map((s) => s.stateId),
    elements = b.states.flatMap((s) => s.elements.map((e) => e.elementId));
  check(
    unique(pageIds) &&
      unique(stateIds) &&
      unique(elements) &&
      [...pageIds, ...stateIds, ...elements].every((i) => idPattern.test(i)),
  );
  const states = new Map(b.states.map((s) => [s.stateId, s]));
  for (const p of b.pages) {
    check(
      p.kind === "page" &&
        unique(p.stateIds) &&
        p.stateIds.every((id) => states.get(id)?.pageId === p.pageId),
    );
  }
  for (const s of b.states) {
    check(
      s.kind === "state" &&
        b.pages.some(
          (p) => p.pageId === s.pageId && p.stateIds.includes(s.stateId),
        ),
    );
    const local = new Set(s.elements.map((e) => e.elementId));
    for (const e of s.elements) {
      check(unique(e.locators.map((l) => l.id)));
      check(
        !Object.keys(e.attributes).some((key) =>
          /^(?:value|defaultValue|srcdoc|html|headers|body)$/i.test(key),
        ),
      );
      if (e.preferredLocatorId !== null)
        check(
          e.locators.some(
            (l) =>
              l.id === e.preferredLocatorId &&
              l.status === "VERIFIED" &&
              l.count === 1 &&
              l.identityMatch,
          ),
        );
      for (const sel of [
        ...e.scope.frameChain,
        ...e.scope.containerChain,
        ...e.locators,
      ])
        check(
          !sel.value?.includes(">>") &&
            (sel.strategy !== "role" || sel.exact === true),
        );
    }
    for (const component of s.components) {
      check(local.has(component.elementId));
      if (component.rowActionTemplates?.length) {
        check(
          component.type === "table" &&
            component.columns?.some(
              (col) => col.name === component.rowKeyColumn,
            ),
        );
        check(
          component.rowActionTemplates.every(
            (t) =>
              !!t.rowKeyParameter &&
              !!t.actionRole &&
              t.status === "UNVERIFIED",
          ),
        );
      }
    }
  }
  for (const edge of b.transitions.edges)
    check(
      states
        .get(edge.fromStateId)
        ?.elements.some((e) => e.elementId === edge.elementId) &&
        (edge.toStateId === null
          ? edge.status !== "observed"
          : states.has(edge.toStateId)),
    );
  for (const [k, n] of Object.entries({
    pages: pageIds.length,
    states: stateIds.length,
    elements: elements.length,
  }))
    check(b.report.counts[k] === n);
  return b;
}
const digest = (s: string) => createHash("sha256").update(s).digest("hex");
export async function openKnowledge(directory: string) {
  let root = path.resolve(directory),
    published = false;
  if (path.basename(root) === "current") {
    const parent = path.dirname(root),
      pointer = JSON.parse(
        await limitedRead(await safePath(parent, "current")),
      ) as { revision: string };
    check(/^[\w-]+$/.test(pointer.revision));
    root = await safePath(parent, "runs/" + pointer.revision);
    published = true;
  }
  const read = async (name: string) => limitedRead(await safePath(root, name));
  let checks: Record<string, string> | undefined;
  try {
    checks = JSON.parse(await read("checksums.json"));
  } catch (e) {
    if (!missing(e) || published) throw e;
  }
  const get = async (name: string) => {
    const str = await read(name);
    if (checks) check(checks[name] === digest(str));
    const doc = parseYaml(str);
    if (!knowledgeSchema(doc)) return fail("INVALID_KNOWLEDGE");
    return doc;
  };
  const index = await get("index.yaml");
  if (index.kind !== "index") return fail("INVALID_KNOWLEDGE");
  check(index.files.length <= 50000 && unique(index.files));
  if (checks) check(Object.keys(checks).length === index.files.length + 1);
  const pages: Kind<"page">[] = [],
    states: State[] = [];
  let report: Kind<"report"> | undefined,
    transitions: Kind<"transitions"> | undefined;
  for (const f of index.files) {
    check(/^(?:(?:pages|states)\/[\w.-]+|transitions|report)\.yaml$/.test(f));
    const doc = await get(f);
    if (doc.kind === "page" && f === "pages/" + doc.pageId + ".yaml")
      pages.push(doc);
    else if (doc.kind === "state" && f === "states/" + doc.stateId + ".yaml")
      states.push(doc);
    else if (doc.kind === "report" && f === "report.yaml") report = doc;
    else if (doc.kind === "transitions" && f === "transitions.yaml")
      transitions = doc;
    else fail("INVALID_KNOWLEDGE");
  }
  const expected = new Set([
    ...index.files,
    "index.yaml",
    ...(checks ? ["checksums.json"] : []),
  ]);
  async function inventory(rel: string) {
    for (const ent of await readdir(rel ? await safePath(root, rel) : root, {
      withFileTypes: true,
    })) {
      const f = rel ? rel + "/" + ent.name : ent.name;
      if (ent.isDirectory() && (f === "pages" || f === "states"))
        await inventory(f);
      else check(ent.isFile() && expected.has(f));
    }
  }
  await inventory("");
  if (!report || !transitions) return fail("INVALID_KNOWLEDGE");
  return validateBundle({ index, pages, states, report, transitions });
}
export function buildBundle(
  s: Settings,
  runId: string,
  p: Progress,
  g: Exploration,
  previous?: Bundle,
): Bundle {
  if (previous)
    check(
      JSON.stringify(previous.index.scope) ===
        JSON.stringify(scopeOf(s.config)),
    );
  const states = new Map(previous?.states.map((x) => [x.stateId, x])),
    pages = new Map(
      previous?.pages.map((x) => [
        x.pageId,
        { ...x, stateIds: [...x.stateIds] },
      ]),
    );
  for (const x of p.captures) {
    const state = x.state,
      old = states.get(state.stateId);
    if (old) {
      const changed =
        JSON.stringify([old.elements, old.components]) !==
        JSON.stringify([state.elements, state.components]);
      state.revision = old.revision + Number(changed);
    }
    states.set(state.stateId, state);
    const page = pages.get(state.pageId) ?? {
      kind: "page",
      schemaVersion: v,
      pageId: state.pageId,
      route: new URL(x.url).pathname,
      url: x.url,
      title: x.title,
      stateIds: [],
    };
    if (!page.stateIds.includes(state.stateId))
      page.stateIds.push(state.stateId);
    page.stateIds.sort();
    page.title = x.title;
    pages.set(page.pageId, page);
  }
  const pageList = [...pages.values()].sort((a, b) =>
      a.pageId.localeCompare(b.pageId),
    ),
    stateList = [...states.values()].sort((a, b) =>
      a.stateId.localeCompare(b.stateId),
    );
  const edges = new Map<string, Edge>();
  for (const e of [...(previous?.transitions.edges ?? []), ...g.edges])
    edges.set(JSON.stringify(e), e);
  const limitations = [...new Set(p.issues)].sort();
  if (
    previous?.states.some(
      (x) => !p.captures.some((y) => y.state.stateId === x.stateId),
    )
  )
    limitations.push("retained_not_observed");
  const timings = p.captures
    .map((x) => x.durationMs)
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  const percentile = (q: number) =>
    timings[Math.max(0, Math.ceil(q * timings.length) - 1)] ?? 0;
  const report: Kind<"report"> = {
    kind: "report",
    schemaVersion: v,
    runId,
    status: limitations.length ? "partial" : "complete",
    counts: {
      captureP50Ms: percentile(0.5),
      captureP95Ms: percentile(0.95),
      processPeakRssKiB: process.resourceUsage().maxRSS,
      optionalModelCalls: 0,
      pages: pages.size,
      states: states.size,
      elements: stateList.reduce((n, s) => n + s.elements.length, 0),
      blockedActions: [...edges.values()].filter((e) => e.status === "blocked")
        .length,
      actions: g.actions,
      visited: p.done.length - (p.skipped ?? 0),
      skipped: p.skipped ?? 0,
    },
    limitations,
    errors: limitations.filter((reason) =>
      [
        "ACCESS_DENIED",
        "RUNTIME_ERROR",
        "POLICY_DENIED",
        "branch_unresolved",
        "request_failed",
        "detached_or_changed",
      ].includes(reason),
    ),
  };
  const b: Bundle = {
    index: {
      kind: "index",
      schemaVersion: v,
      runId,
      scope: scopeOf(s.config),
      observedAt: new Date().toISOString(),
      files: [],
    },
    pages: pageList,
    states: stateList,
    transitions: {
      kind: "transitions",
      schemaVersion: v,
      edges: [...edges.values()],
    },
    report,
  };
  b.index.files = documents(b)
    .slice(1)
    .map(([f]) => f);
  return validateBundle(b);
}
export async function current(s: Settings) {
  try {
    return await openKnowledge(path.join(s.output, "current"));
  } catch (e) {
    if (missing(e)) {
      try {
        await readFile(await safePath(s.output, "current"));
      } catch (p) {
        if (missing(p)) return undefined;
      }
    }
    throw e;
  }
}
export async function publish(s: Settings, b: Bundle) {
  check(JSON.stringify(b.index.scope) === JSON.stringify(scopeOf(s.config)));
  const secrets = [
    process.env[s.config.auth.emailEnv],
    process.env[s.config.auth.passwordEnv],
  ].filter((v): v is string => !!v);
  const publicData = JSON.stringify(b);
  if (secrets.some((secret) => publicData.includes(secret)))
    fail("INVALID_KNOWLEDGE");
  validateBundle(b);
  const revision = b.index.runId + "-" + randomUUID();
  const stage = await safePath(s.output, "runs/.stage-" + revision);
  await mkdir(stage, { recursive: true });
  const sums: Record<string, string> = {};
  for (const [name, doc] of documents(b)) {
    const data = stringify(doc, { aliasDuplicateObjects: false, lineWidth: 0 });
    sums[name] = digest(data);
    await atomic(stage, name, data);
  }
  await atomic(stage, "checksums.json", JSON.stringify(sums));
  await openKnowledge(stage);
  const db = new DatabaseSync(await safePath(s.output, "publication.sqlite"));
  try {
    db.exec("BEGIN EXCLUSIVE");
    const old = await current(s);
    if (old)
      check(JSON.stringify(old.index.scope) === JSON.stringify(b.index.scope));
    await rename(stage, await safePath(s.output, "runs/" + revision));
    await atomic(s.output, "current", JSON.stringify({ revision }));
  } finally {
    db.close();
  }
  return path.join(s.output, "runs", revision);
}
export function diff(from: Bundle, to: Bundle) {
  check(JSON.stringify(from.index.scope) === JSON.stringify(to.index.scope));
  const a = new Map(from.states.map((s) => [s.stateId, s])),
    b = new Map(to.states.map((s) => [s.stateId, s]));
  return {
    added: [...b.keys()].filter((k) => !a.has(k)),
    changed: [...b.keys()].filter(
      (k) =>
        a.has(k) &&
        JSON.stringify(a.get(k)?.elements) !==
          JSON.stringify(b.get(k)?.elements),
    ),
    notObserved: [...a.keys()].filter(
      (k) =>
        !b.has(k) ||
        (from.index.runId !== to.index.runId &&
          a.get(k)?.observedAt === b.get(k)?.observedAt),
    ),
  };
}
export function findElements(
  b: Bundle,
  q: { pageId?: string; stateId?: string; name: string; limit?: number },
): ElementInfo[] {
  return b.states
    .filter(
      (s) =>
        (!q.pageId || s.pageId === q.pageId) &&
        (!q.stateId || s.stateId === q.stateId),
    )
    .flatMap((s) => s.elements)
    .filter((e) =>
      [e.elementId, e.semanticName, e.accessibleName, ...e.aliases].includes(
        q.name,
      ),
    )
    .slice(0, Math.min(50, Math.max(1, q.limit ?? 50)));
}
