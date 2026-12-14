import { summarizeSystem } from "./system-evidence.mjs";
import { collectDependencies } from "./dependency-evidence.mjs";
import { publicControls } from "./public-control.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
import { hash } from "../dist/config.js";
const root = "knowledge/siliconstack-dev-adelaide/",
  dest = root + "super-admin/",
  atlas = root + "published/atlas/";
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const cp = read(root + "kb/.state/checkpoint.json"),
  groups = read(atlas + "page-groups.json"),
  deep = read(atlas + "deep-scan.json");
const normalize = (k) =>
  k
    .replace(/^auth:/, "")
    .replaceAll(":recordId", "{id}")
    .replace(/\/(?:\d+|[0-9a-f-]{32,})(?=\/|$)/gi, "/{id}")
    .replace(/\{rep-email-\d+\}/g, "{rep}");
const map = new Map(),
  detail = {};
function entry(key) {
  const route = key === "/404" ? key : normalize(key);
  if (!map.has(route))
    map.set(route, { route, checkpoint: [], atlas: [], gaps: [] });
  return map.get(route);
}
for (const [k, v] of Object.entries(cp.done))
  entry(k).checkpoint.push(v.status);
for (const p of groups.pages)
  for (const v of p.variants) {
    const row = entry(p.route + (v.query ? "?" + v.query : ""));
    row.atlas = [...(v.atlasFiles || []), ...(v.qaPages || [])].filter((file) =>
      fs.existsSync(atlas + file),
    );
    if (p.route.startsWith("/customers/customer-list/{id}"))
      row.atlas.push("customer-search-detail.json");
  }
for (const [i, p] of deep.pages.entries()) {
  const record = entry(p.route + (p.query ? "?" + p.query : ""));
  record.deepScanPage = i;
  record.readiness = p.readiness?.pageApis || [];
}
function validate(loc) {
  assert.equal(loc.status, "VERIFIED");
  assert.equal(loc.count, 1);
  assert.equal(loc.identityMatch, true);
  const { id, count, status, identityMatch, ...selector } = loc;
  assert.equal(hash(selector), id);
}
const followPlan = fs.existsSync(dest + "option-plan.json")
  ? read(dest + "option-plan.json")
  : [];
const optionsByRoute = {};
for (const folder of ["read-audit", "bindings"].filter((f) =>
  fs.existsSync(dest + f),
))
  for (const f of fs
    .readdirSync(dest + folder)
    .filter((f) => f.endsWith(".json"))) {
    const x = read(dest + folder + "/" + f);
    if (!x.openings) continue;
    const row = entry(x.route);
    assert.equal(
      f,
      hash(
        folder === "bindings"
          ? x.route
          : "https://crm.siliconstack.com.au" + x.route,
      ) + ".json",
    );
    assert(!row.file);
    assert(
      row.checkpoint.length ||
        row.atlas.length ||
        x.route === "/automations/touchpoints/:recordId?tab=Settings",
    );
    const states = [x.state, ...x.openings.map((o) => o.state).filter(Boolean)];
    for (const state of states) state.elements = publicControls(state.elements);
    const elements = states.flatMap((s) => s.elements);
    for (const e of elements) if (e.locator) validate(e.locator);
    for (const o of x.openings) {
      validate(o.trigger);
      assert(x.state.elements.some((e) => e.locator?.id === o.trigger.id));
      if (o.kind === "dropdown") assert(o.labels.length <= o.rendered);
    }
    const issues = new Set([
      ...x.issues,
      ...x.openings.flatMap((o) => o.issues || []),
    ]);
    const observed = x.state.elements.filter(
      (e) => e.kind === "dropdown" && !e.disabled,
    );
    const previous = x.openings.filter((o) => o.kind === "dropdown");
    const current = fs.existsSync(dest + "options/" + f)
      ? read(dest + "options/" + f)
      : null;
    if (
      folder === "bindings" &&
      fs.existsSync(dest + "dependencies/records/" + f)
    ) {
      row.recordOptions = "dependencies/records/" + f;
      const extra = read(dest + row.recordOptions);
      assert.equal(extra.route, row.route);
      for (const c of extra.controls) {
        if (c.trigger) validate(c.trigger);
        if (c.labels) assert.equal(c.labels.length + c.redacted, c.rendered);
      }
      x.recordOptions = extra;
    }
    collectDependencies(dest, f, row, current, x, validate);
    const controls = current?.controls || [];
    if (current) {
      assert.equal(current.route, x.route);
      assert.equal(current.resolved, x.resolved);
      row.optionsFile = "options/" + f;
      optionsByRoute[row.route] = current;
      for (const opt of controls) {
        if (opt.trigger) validate(opt.trigger);
        if (opt.labels)
          assert.equal(opt.labels.length + opt.redacted, opt.rendered);
        if (opt.exhaustive)
          assert(
            opt.reachedEnd &&
              opt.rendered > 0 &&
              !opt.redacted &&
              !opt.duplicate &&
              !opt.loading,
          );
      }
    }
    const active = controls.filter((e) => e.status !== "disabled");
    // Report the current screen separately from historical selector identity.
    // Each control was opened independently and verified against its live node.
    const allOpened =
      active.length > 0 &&
      active.length === observed.length &&
      active.every(
        (o) =>
          (o.rendered > 0 || o.samples?.some((s) => !s.filtered)) &&
          (o.trigger || o.runtimeOnly) &&
          !o.observedAt,
      );
    if (controls.some((e) => e.runtimeOnly)) issues.add("runtime_only");
    if (current && active.length !== observed.length)
      issues.add("inventory_changed");
    const match = (e) =>
      controls.find(
        (o) => o.trigger && e.locator && o.trigger.id === e.locator.id,
      ) ||
      (e.field &&
      observed.filter((a) => a.field === e.field).length === 1 &&
      controls.filter((o) => o.field === e.field).length === 1
        ? controls.find((o) => o.field === e.field)
        : null);
    if (
      previous.some(
        (o) =>
          !controls.some((v) => v.exhaustive && v.trigger?.id === o.trigger.id),
      ) ||
      controls.some((o) => o.status !== "disabled" && !o.exhaustive)
    )
      issues.add("options_partial");
    if (controls.some((o) => o.redacted)) issues.add("labels_redacted");
    if (controls.some((o) => o.status === "behind_overlay"))
      issues.add("behind_overlay");
    if (
      controls.some(
        (o) => o.status === "not_opened" || o.status === "unresolved",
      )
    )
      issues.add("more_states");
    if (elements.some((e) => !e.locator)) issues.add("unresolved");
    if (elements.some((e) => e.rowScoped)) issues.add("needs_row_key");
    if (
      x.state.elements.some(
        (e) =>
          !e.disabled &&
          (e.kind === "dropdown" ||
            (e.role === "tab" && e.selected === "false")) &&
          !x.openings.some((o) => o.trigger.id === e.locator?.id) &&
          !(
            e.kind === "dropdown" &&
            (allOpened ||
              current?.runtimeFields?.includes(e.field) ||
              (current?.runtimeGroup && observed.length === active.length) ||
              match(e)?.rendered > 0 ||
              match(e)?.samples?.length)
          ),
      )
    )
      issues.add("more_states");
    Object.assign(row, {
      file: folder + "/" + f,
      resolved: normalize(x.resolved),
      observedAt: x.state.observedAt,
      controls: elements.length,
      verified: elements.filter((e) => e.locator).length,
      rowScoped: elements.filter((e) => e.rowScoped).length,
      openings: x.openings.length,
      gaps: [...issues],
    });
    detail[row.route] = x;
    if (process.argv.includes("--sanitize") && !x.recordOptions)
      fs.writeFileSync(
        dest + folder + "/" + f,
        JSON.stringify(x, null, 2) + "\n",
      );
  }
const pages = [...map.values()].sort((a, b) => a.route.localeCompare(b.route));
for (const p of pages)
  if (!p.file)
    p.gaps.push(
      p.route.startsWith("/auth/")
        ? "login_flow"
        : p.route === "/404"
          ? "not_found"
          : p.route.includes("{")
            ? "requires_binding"
            : "missing",
    );
if (fs.existsSync(dest + "automation-diagnostics.json")) {
  for (const diag of read(dest + "automation-diagnostics.json")) {
    const p = map.get(diag.route);
    if (!p || p.controls) continue;
    p.diagnostic = diag;
    if (diag.outcome)
      p.gaps = [...p.gaps.filter((g) => g !== "missing"), diag.outcome];
  }
}
const sum = (k) => pages.reduce((a, p) => a + (p[k] || 0), 0);
const live = pages.filter((p) => p.file);
const systemScan = summarizeSystem(
  dest,
  pages,
  optionsByRoute,
  detail,
  validate,
);
const counts = {
  systemScan,
  checkpoint: Object.keys(cp.done).length,
  checkpointPartial: Object.values(cp.done).filter(
    (r) => r.status === "partial",
  ).length,
  historicalQA: pages.flatMap((p) => p.atlas).filter((f) => f.endsWith(".yaml"))
    .length,
  uniqueDestinations: new Set(
    live.filter((p) => p.controls).map((p) => p.resolved),
  ).size,
  union: pages.length,
  live: live.length,
  previousPartial: live.filter((p) => p.checkpoint.includes("partial")).length,
  withContent: live.filter((p) => p.controls && !p.gaps.includes("no_content"))
    .length,
  redirects: live.filter((p) => p.route !== p.resolved).length,
  openings: sum("openings"),
  controls: sum("controls"),
  verified: sum("verified"),
  rowScoped: sum("rowScoped"),
  issues: {},
};
for (const p of pages)
  for (const g of p.gaps) counts.issues[g] = (counts.issues[g] || 0) + 1;
const results = Object.values(optionsByRoute).flatMap((x) => x.controls);
const progress = {
  targets: followPlan.length,
  observations: Object.keys(optionsByRoute).length,
  recordTemplates: live.filter((p) => p.file.startsWith("bindings/")).length,
  dropdowns: results.length,
  opened: results.filter((e) => e.rendered > 0).length,
  atEnd: results.filter((e) => e.reachedEnd && e.rendered).length,
  fullLabels: results.filter((e) => e.exhaustive).length,
  runtimeOnly: results.filter((o) => o.runtimeOnly).length,
  redacted: results.filter((o) => o.redacted > 0).length,
  behindOverlay: results.filter((o) => o.status === "behind_overlay").length,
  publicLabels: results.flatMap((e) => e.labels || []).length,
};
for (const gap of ["more_states", "options_partial"]) {
  const planned = followPlan.filter((p) => p.gaps.includes(gap));
  progress[gap] = {
    initial: planned.length,
    remaining: planned.filter((p) => entry(p.route).gaps.includes(gap)).length,
  };
}
counts.followup = progress;
const rows = followPlan.map((plan) => {
  const r = entry(plan.route),
    current = optionsByRoute[r.route];
  const options = current?.controls || [];
  const parent = r.route.replace(/\/(create|add|new-list|upload|model)$/, "");
  const parentEvidence =
    parent !== r.route &&
    optionsByRoute[parent]?.controls.find((e) => e.pageSize && e.exhaustive);
  return {
    route: r.route,
    initial: plan.gaps,
    remaining: plan.gaps.filter((g) => r.gaps.includes(g)),
    optionsFile: r.optionsFile,
    dependencies: r.dependencies,
    afterClose: options.filter((o) => o.afterClose).length,
    runtimeSearches: current?.runtimeGroup?.fieldCount || 0,
    conditional: options.filter((o) => !o.rendered && o.samples?.length).length,
    observed: options.length,
    opened: options.filter((o) => o.rendered > 0).length,
    atEnd: options.filter((o) => o.reachedEnd && o.rendered).length,
    labelsComplete: options.filter((o) => o.exhaustive).length,
    limitations: [
      ...new Set(
        options
          .flatMap((o) => [
            o.status !== "end_observed" && o.status,
            o.redacted && "labels_redacted",
            o.runtimeOnly && "runtime_only",
          ])
          .filter(Boolean),
      ),
    ],
    parentPagination:
      parentEvidence &&
      options.some((o) => o.pageSize && o.status === "behind_overlay")
        ? { route: parent, labels: parentEvidence.labels, scope: "parent_only" }
        : undefined,
  };
});
assert.equal(new Set(rows.map((r) => r.route)).size, rows.length);
const records = pages
  .filter(
    (p) =>
      p.file?.startsWith("bindings/") || p.gaps.includes("requires_binding"),
  )
  .map((p) => ({
    route: p.route,
    file: p.file,
    source: detail[p.route]?.source,
    recordOptions: p.recordOptions,
    resolved: p.resolved,
    controls: p.controls,
    verified: p.verified,
  }));
fs.writeFileSync(
  dest + "followup.json",
  JSON.stringify({ status: "partial", progress, records, rows }, null, 2) +
    "\n",
);
if (fs.existsSync(dest + "dependency-plan.json")) {
  const plan = read(dest + "dependency-plan.json");
  assert.equal(plan.length, new Set(plan.map((p) => p.route)).size);
  const audit = plan.map((item) => {
    const row = rows.find((r) => r.route === item.route),
      current = optionsByRoute[item.route],
      deps = current.dependencies || {};
    assert.equal(row.optionsFile, item.optionsFile);
    const steps = [
      ...(deps.parents?.steps || []),
      ...(deps.variants?.steps || []),
      ...(deps.alternate?.steps || []),
      ...(deps.country?.steps || []),
      ...(deps.vehicle?.steps || []),
    ];
    const baseline = read(dest + item.optionsFile);
    const blockers = current.controls
      .filter((c) => !c.exhaustive)
      .map((c) => ({
        field: c.field,
        triggerId: c.trigger?.id,
        status: c.status,
        redacted: c.redacted,
        samples: c.samples,
      }));
    return {
      route: item.route,
      initial: item.remaining,
      remaining: item.remaining.filter((g) => row.remaining.includes(g)),
      files: row.dependencies,
      original: baseline.controls.length,
      observed: deps.catalogue?.controls.length,
      parentClicks: steps.filter((s) => s.selection === "clicked").length,
      afterClose: row.afterClose,
      runtimeSearches: row.runtimeSearches,
      conditional: row.conditional,
      blockers,
    };
  });
  const summary = {
    targets: audit.length,
    revisited: audit.filter((r) => r.files?.catalogue).length,
    dialogs: audit.filter((r) => r.files?.overlays).length,
    parentClicks: audit.reduce((n, r) => n + r.parentClicks, 0),
    afterClose: audit.reduce((n, r) => n + r.afterClose, 0),
    conditional: audit.reduce((n, r) => n + r.conditional, 0),
  };
  for (const gap of ["more_states", "options_partial"]) {
    summary[gap] = {
      initial: audit.filter((r) => r.initial.includes(gap)).length,
      remaining: audit.filter((r) => r.remaining.includes(gap)).length,
    };
  }
  fs.writeFileSync(
    dest + "dependency-report.json",
    JSON.stringify(
      {
        status: "partial",
        summary,
        system: {
          routes: pages.length,
          more_states: pages
            .filter((p) => p.gaps.includes("more_states"))
            .map((p) => p.route),
          options_partial: pages
            .filter((p) => p.gaps.includes("options_partial"))
            .map((p) => p.route),
        },
        rows: audit,
      },
      null,
      2,
    ) + "\n",
  );
  counts.dependencies = summary;
}
const index = {
  scope: "CRM-Dev / Adelaide Mini Garage / super-admin",
  status: "partial",
  checkpointRunId: cp.runId,
  counts,
  pages,
};
const json = JSON.stringify({ index, detail, optionsByRoute });
assert(
  !/[\w.+-]+@[\w.-]+\.[a-z]{2,}|\b[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}\b/i.test(
    JSON.stringify({ detail, optionsByRoute }),
  ),
);
fs.writeFileSync(
  dest + "automation-index.json",
  JSON.stringify(index, null, 2) + "\n",
);
if (fs.existsSync("scripts/automation-view.html"))
  fs.writeFileSync(
    dest + "automation.html",
    fs
      .readFileSync("scripts/automation-view.html", "utf8")
      .replace("/*DATA*/null", () => json.replaceAll("<", "\\u003c")),
  );
console.log(counts);
