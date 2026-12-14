import fs from "node:fs";
import assert from "node:assert/strict";
export function collectDependencies(dest, filename, row, current, x, validate) {
  if (!current) return;
  const evidence = {};
  for (const stage of [
    "catalogue",
    "reverse",
    "overlays",
    "recheck",
    "parents",
    "variants",
    "alternate",
    "country",
    "vehicle",
  ]) {
    const path = "dependencies/" + stage + "/" + filename;
    if (!fs.existsSync(dest + path)) continue;
    const snapshot = JSON.parse(fs.readFileSync(dest + path, "utf8"));
    assert.equal(snapshot.route, row.route);
    assert.equal(snapshot.source, x.resolved);
    assert(!snapshot.issues.includes("auth"));
    if (snapshot.close) {
      validate(snapshot.close);
      assert(
        [
          snapshot.source,
          snapshot.source.replace(/\/(create|add|upload|model|new-list)$/, ""),
        ].includes(snapshot.destination),
      );
    }
    for (const c of [
      ...(snapshot.controls || []),
      ...(snapshot.steps || []),
      ...(snapshot.inventory || []),
    ]) {
      if (c.trigger) validate(c.trigger);
      if (c.searchInput) validate(c.searchInput);
      if (c.option)
        assert(
          c.option.identityMatch &&
            c.option.count === 1 &&
            (!c.option.label || c.labels.includes(c.option.label)),
        );
      if (c.labels) {
        assert.equal(c.labels.length + c.redacted, c.rendered);
        if (c.availability !== undefined) {
          assert.equal(c.availability.length, c.rendered);
          assert.equal(c.availability.replaceAll("1", "").length, c.disabled);
        }
      }
      if (c.exhaustive)
        assert(
          c.reachedEnd &&
            !c.redacted &&
            !c.loading &&
            !c.duplicate &&
            !c.search,
        );
    }
    evidence[stage] = { path, ...snapshot };
  }
  if (!Object.keys(evidence).length) return;
  row.dependencies = Object.fromEntries(
    Object.entries(evidence).map(([k, v]) => [k, v.path]),
  );
  current.dependencies = evidence;
  const controls = current.controls;
  const same = (a, b) => a.trigger && a.trigger.id === b.trigger?.id;
  const match = (a, b) =>
    same(a, b) ||
    (a.field &&
      a.field === b.field &&
      controls.filter((o) => o.field === a.field).length === 1);
  const valid = (c) =>
    c.status === "end_observed" &&
    c.reachedEnd &&
    c.rendered > 0 &&
    !c.loading &&
    (c.trigger || c.runtimeOnly) &&
    !c.error;
  function improve(i, c, snapshot) {
    const old = controls[i];
    if (!valid(c) || (old.exhaustive && !c.exhaustive)) return;
    if (
      (old.rendered && c.rendered < old.rendered) ||
      (old.redacted != null && c.redacted > old.redacted)
    )
      return;
    controls[i] = {
      ...c,
      evidenceFile: snapshot.path,
      context: snapshot.destination || snapshot.source,
      afterClose: !!snapshot.close,
    };
  }
  for (const stage of ["catalogue", "reverse", "overlays", "recheck"]) {
    const snapshot = evidence[stage];
    if (!snapshot) continue;
    for (const c of snapshot.controls) {
      const candidates = controls.flatMap((o, i) =>
        match(o, c) && (!snapshot.close || o.status === "behind_overlay")
          ? [i]
          : [],
      );
      if (candidates.length === 1) improve(candidates[0], c, snapshot);
      else if (
        snapshot.close &&
        c.pageSize &&
        valid(c) &&
        !controls.some((o) => o.pageSize) &&
        x.state.elements.some(
          (o) => o.kind === "dropdown" && o.locator?.id === c.trigger?.id,
        )
      ) {
        controls.push({
          ...c,
          afterClose: true,
          context: snapshot.destination,
          evidenceFile: snapshot.path,
        });
      }
    }
  }
  for (const pagination of [evidence.variants, evidence.alternate])
    if (
      row.route.endsWith("automation-monitoring") &&
      pagination?.controls?.length === 3 &&
      pagination.controls.every((c) => c.pageSize && valid(c)) &&
      x.state.elements.filter((e) => e.kind === "dropdown").length === 3
    ) {
      current.controls = pagination.controls.map((c) => ({
        ...c,
        evidenceFile: pagination.path,
        context: pagination.source,
      }));
    }
  // Each email lookup was opened once per distinct live handle. Retain the group only,
  // without assigning ephemeral options to a particular control by position.
  if (/\/(sss-alert|wep)-email-configuration$/.test(row.route)) {
    const scan = evidence.alternate;
    const unknown = controls.filter(
      (o) => o.runtimeOnly && !o.rendered && o.status === "empty",
    );
    if (
      scan &&
      unknown.length &&
      scan.inventory.length === controls.length &&
      scan.inventory.filter((c) => c.runtimeOnly && !c.disabled).length ===
        unknown.length &&
      scan.steps.length === unknown.length &&
      scan.steps.every(
        (c) => valid(c) && c.runtimeOnly && c.searchInput && c.search === "Ade",
      ) &&
      controls.every((c) => unknown.includes(c) || valid(c))
    ) {
      current.runtimeGroup = {
        stage: "alternate",
        fieldCount: unknown.length,
        filtered: true,
        query: "Ade",
      };
    }
  }
  const wizard = evidence.country;
  if (wizard && /\/setup-wizard(?:\/information)?$/.test(row.route)) {
    const countries = wizard.steps.filter(
      (s) =>
        s.field === "Country" &&
        s.runtimeOnly &&
        valid(s) &&
        s.selection === "clicked",
    );
    const dependent = wizard.steps.filter(
      (s) => s.field === "Timezone" && valid(s),
    );
    if (
      countries.length === 2 &&
      dependent.length === 2 &&
      countries[1].option.label === "Australia" &&
      x.state.elements.filter(
        (e) => e.field === "Country" && !e.disabled && e.kind === "dropdown",
      ).length === 1
    ) {
      current.runtimeFields = ["Country"];
    }
  }
  // Preserve the baseline, including empty lists. Parent-specific samples do not establish full enumeration.
  for (const stage of [
    "parents",
    "variants",
    "alternate",
    "country",
    "vehicle",
  ]) {
    const snapshot = evidence[stage];
    if (!snapshot?.steps) continue;

    for (const [i, c] of snapshot.steps.entries()) {
      if (!valid(c)) continue;
      const candidates = controls.filter((o) => match(o, c));
      if (candidates.length === 1) {
        const item = candidates[0];
        (item.samples ??= []).push({
          stage,
          step: i,
          rendered: c.rendered,
          filtered: !!c.search,
        });
      }
    }
  }
}
