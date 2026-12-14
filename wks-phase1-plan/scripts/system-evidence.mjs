import fs from "node:fs";
import assert from "node:assert/strict";
const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
export function summarizeSystem(dest, pages, optionsByRoute, detail, validate) {
  if (!fs.existsSync(dest + "system-plan.json")) return;
  const plan = read(dest + "system-plan.json"),
    rows = [],
    keys = new Set();
  assert.equal(plan.length, new Set(plan.map((p) => p.route)).size);
  for (const target of plan) {
    const page = pages.find((p) => p.route === target.route),
      baseline = detail[target.route];
    assert.equal(target.file, page.file);
    const filename = target.file.split("/").pop();
    const row = {
      route: target.route,
      initial: target.gaps,
      observations: [],
      tabs: [],
      unresolved: [],
    };
    const candidates = [];
    for (const stage of [
      "system",
      "system-retry",
      "system-close",
      "system-parents",
      "system-records",
      "system-tabs",
      "system-views",
      "system-fragments",
      "system-settled",
      "system-filtered",
      "system-scope",
      "focus-form",
      "focus-close",
      "stable-retry",
      "stable-close",
      "stable-parents",
    ]) {
      const file = "dependencies/" + stage + "/" + filename;
      if (!fs.existsSync(dest + file)) continue;
      const scan = read(dest + file);
      assert.equal(scan.route, target.route);
      assert(!scan.issues.includes("auth"));
      if (scan.source) assert.equal(scan.source, baseline.resolved);
      if (scan.close) {
        validate(scan.close);
        assert.equal(
          scan.destination,
          scan.source.replace(/\/(create|add|upload|model|new-list)$/, ""),
        );
      }
      const items = scan.controls || scan.steps || [];
      const info = {
        stage,
        file,
        date: scan.observedAt,
        issues: scan.issues,
        destination: scan.destination,
        count: items.length,
        indexed: 0,
        refs: 0,
        redacted: 0,
        ambiguous: 0,
      };
      for (const [offset, o] of items.entries()) {
        if (o.trigger) validate(o.trigger);
        if (o.searchInput) validate(o.searchInput);
        if (o.rendered) {
          assert(o.local);
          const { scope, keyId, refs } = o.local;
          assert([target.route, baseline.route].includes(scope));
          keys.add(keyId);
          assert.equal(refs.length, o.rendered);
          assert.equal(new Set(refs.map((r) => r.ref)).size, refs.length);
          assert.equal(o.labels.length + o.redacted, o.rendered);
          assert.equal(refs.filter((r) => !r.enabled).length, o.disabled);
          assert(
            refs.every(
              (r, i) =>
                /^[a-f0-9]{32}$/.test(r.ref) &&
                r.enabled === (o.availability[i] === "1"),
            ),
          );
          info.refs += refs.length;
          info.redacted += o.redacted;
          if (o.duplicate) info.ambiguous++;
          if (o.reachedEnd && !o.loading && !o.stalled) info.indexed++;
        }
        candidates.push({ stage, file, offset, o });
      }
      row.observations.push(info);
      if (
        (stage === "system-tabs" ||
          stage === "system-views" ||
          stage === "system-fragments" ||
          stage === "system-settled" ||
          stage === "system-filtered" ||
          stage === "system-scope") &&
        scan.tabs?.length
      )
        row.tabs = [];
      for (const t of scan.tabs || []) {
        if (t.trigger) validate(t.trigger);
        if (t.status === "selected") {
          assert(t.trigger || t.runtimeOnly);
          assert(t.elements.length && t.destination);
          for (const el of t.elements) if (el.locator) validate(el.locator);
        }
        row.tabs.push({
          name: t.name,
          trigger: t.trigger,
          runtimeOnly: t.runtimeOnly,
          status: t.status,
          destination: t.destination,
          controls: t.elements?.length,
        });
      }
    }
    const isRecord = target.file.startsWith("bindings/");
    const expected = isRecord
      ? baseline.state.elements.filter(
          (e) => e.role === "tab" && e.selected === "false" && !e.disabled,
        )
      : [];
    if (isRecord) {
      const tabsComplete =
        expected.length > 0 &&
        row.tabs.length === expected.length &&
        row.tabs.every((t) => t.status === "selected") &&
        expected.every(
          (e) => !e.name || row.tabs.some((t) => t.name === e.name),
        );
      const required = baseline.state.elements.filter(
        (e) => e.kind === "dropdown" && !e.disabled,
      );
      const opened = [
        "system-records",
        "system-tabs",
        "system-views",
        "system-fragments",
        "system-settled",
        "system-filtered",
        "system-scope",
      ]
        .map((stage) =>
          candidates.filter(
            (c) =>
              c.stage === stage && c.o.status === "end_observed" && c.o.local,
          ),
        )
        .sort((a, b) => b.length - a.length)[0];
      row.expectedTabs = expected.length;
      row.expectedDropdowns = required.length;
      if (!tabsComplete) row.unresolved.push("tabs");
      if (
        required.length &&
        (opened.length !== required.length ||
          required.some(
            (e) => e.field && !opened.some((c) => c.o.field === e.field),
          ))
      )
        row.unresolved.push("dropdown_inventory");
      if (!row.unresolved.length)
        page.gaps = page.gaps.filter((g) => g !== "more_states");
    }
    const controls = optionsByRoute[target.route]?.controls || [];
    row.lists = [];
    for (const item of controls.filter((o) => o.status !== "disabled")) {
      const choices = candidates.filter(
        ({ o, stage }) =>
          o.local &&
          o.status === "end_observed" &&
          !o.loading &&
          !o.stalled &&
          ((item.trigger && o.trigger?.id === item.trigger.id) ||
            (item.field &&
              item.field === o.field &&
              controls.filter((c) => c.field === item.field).length === 1) ||
            (item.pageSize &&
              o.pageSize &&
              controls.filter((c) => c.pageSize).length === 1) ||
            (item.runtimeOnly &&
              o.runtimeOnly &&
              !item.field &&
              controls.filter(
                (c) => c.runtimeOnly && !c.field && c.status !== "disabled",
              ).length === 1 &&
              (!stage.endsWith("-parents") ||
                (o.field === "dependent" &&
                  target.route.endsWith("/sss-alert-email-configuration"))))),
      );
      const best = choices.sort(
        (a, b) =>
          Number(!!b.o.deduplication) - Number(!!a.o.deduplication) ||
          Number(!!a.o.duplicate && !a.o.local.refs.some((r) => r.ambiguous)) -
            Number(
              !!b.o.duplicate && !b.o.local.refs.some((r) => r.ambiguous),
            ) ||
          Number(!!a.o.search) - Number(!!b.o.search) ||
          b.o.rendered - a.o.rendered ||
          Number(b.stage === "system-retry") -
            Number(a.stage === "system-retry"),
      )[0];
      const list = {
        field: item.field,
        pageSize: item.pageSize,
        trigger: item.trigger,
        runtimeOnly: item.runtimeOnly,
        baseline: item.status,
      };
      const zero = candidates.filter(
        ({ o }) =>
          !o.rendered &&
          !o.loading &&
          !o.error &&
          (o.empty || o.shape?.emptyState) &&
          ((item.trigger && item.trigger.id === o.trigger?.id) ||
            (item.field && item.field === o.field)),
      );
      if (zero.length)
        list.emptyObservations = zero.map(({ file, offset, o }) => ({
          file,
          offset,
          filter: o.search,
        }));
      if (best) {
        const { stage, file, offset, o } = best;
        Object.assign(list, {
          stage,
          file,
          offset,
          verifiedTrigger: o.trigger,
          filteredBy: o.search,
          rendered: o.rendered,
          hidden: o.redacted,
          duplicate: o.duplicate,
          filtered: !!o.search,
          conditional: stage.endsWith("-parents"),
          ambiguous: o.local.refs.filter((r) => r.ambiguous).length,
        });
      } else
        row.unresolved.push(
          item.status === "end_observed" ? "selector_changed" : item.status,
        );
      row.lists.push(list);
    }
    row.remaining = target.gaps.filter((g) => page.gaps.includes(g));
    // Multiple transient controls may cover a whole group, but cannot be paired by ordinal.
    const transient = row.lists.filter(
      (c) => !c.file && c.runtimeOnly && !c.field,
    );
    if (transient.length >= 2) {
      for (const stage of [
        "stable-retry",
        "system-retry",
        "system",
        "stable-parents",
        "system-parents",
      ]) {
        const group = candidates.filter(
          (c) =>
            c.stage === stage &&
            c.o.runtimeOnly &&
            (c.o.field === "" || c.o.field === "unknown") &&
            c.o.status === "end_observed" &&
            c.o.local,
        );
        if (group.length !== transient.length) continue;
        row.runtimeGroup = {
          stage,
          file: group[0].file,
          offsets: group.map((c) => c.offset),
          filtered: group.some((c) => c.o.search),
          refs: group.reduce((n, c) => n + c.o.rendered, 0),
          hidden: group.reduce((n, c) => n + c.o.redacted, 0),
        };
        break;
      }
    }
    if (row.lists.length) {
      row.indexCoverage =
        row.lists.some((l) => !l.file) &&
        row.lists.filter((l) => !l.file).length !==
          (row.runtimeGroup?.offsets.length || 0)
          ? "missing_values"
          : row.runtimeGroup
            ? "group_only"
            : row.lists.some((l) => l.duplicate)
              ? "ambiguous"
              : row.lists.some(
                    (l) =>
                      l.filtered ||
                      l.conditional ||
                      l.runtimeOnly ||
                      !l.verifiedTrigger,
                  )
                ? "context_required"
                : "indexed";
    }
    row.revisited = row.observations.some((o) =>
      isRecord
        ? o.stage === "system-records" ||
          o.stage === "system-tabs" ||
          o.stage === "system-views"
        : o.stage === "system",
    );
    page.system = row;
    rows.push(row);
  }
  assert(keys.size <= 1);
  const summary = {
    targets: rows.length,
    revisited: rows.filter((r) => r.revisited).length,
    selected: rows.flatMap((r) => r.tabs).filter((t) => t.status === "selected")
      .length,
    expectedTabs: rows.reduce((n, r) => n + (r.expectedTabs || 0), 0),
  };
  for (const g of ["more_states", "options_partial"])
    summary[g] = {
      initial: rows.filter((r) => r.initial.includes(g)).length,
      remaining: rows.filter((r) => r.remaining.includes(g)).length,
    };
  const lists = rows.flatMap((r) => r.lists);
  summary.active = lists.length;
  summary.matched = lists.filter((l) => l.file).length;
  summary.groupOnly = rows.reduce(
    (n, r) => n + (r.runtimeGroup?.offsets.length || 0),
    0,
  );
  summary.withoutIndex = summary.active - summary.matched - summary.groupOnly;
  summary.observedRoutes = rows.filter(
    (r) =>
      r.lists.length &&
      r.lists.filter((l) => !l.file).length ===
        (r.runtimeGroup?.offsets.length || 0),
  ).length;
  summary.uniqueInventoryRoutes = rows.filter(
    (r) =>
      r.lists.length &&
      r.lists.every(
        (c) =>
          c.file &&
          !c.duplicate &&
          !c.runtimeOnly &&
          !c.filtered &&
          !c.conditional &&
          c.verifiedTrigger,
      ),
  ).length;
  summary.emptyEvidence = lists.filter(
    (c) => !c.file && c.emptyObservations?.length && !c.runtimeOnly,
  ).length;
  summary.byCoverage = Object.fromEntries(
    [
      "indexed",
      "context_required",
      "ambiguous",
      "group_only",
      "missing_values",
    ].map((status) => [
      status,
      rows.filter((r) => r.indexCoverage === status).length,
    ]),
  );
  assert.equal(
    Object.values(summary.byCoverage).reduce((a, b) => a + b, 0),
    summary.options_partial.initial,
  );
  summary.duplicates = lists.filter((l) => l.duplicate).length;
  summary.ambiguousRefs = lists.reduce((n, l) => n + (l.ambiguous || 0), 0);
  summary.references = lists.reduce((n, l) => n + (l.rendered || 0), 0);
  summary.hidden = lists.reduce((n, l) => n + (l.hidden || 0), 0);
  fs.writeFileSync(
    dest + "system-report.json",
    JSON.stringify({ status: "partial", summary, rows }, null, 2) + "\n",
  );
  return summary;
}
