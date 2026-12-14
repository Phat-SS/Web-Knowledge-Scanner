import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const base = new URL(
  "../knowledge/siliconstack-dev-adelaide/super-admin/",
  import.meta.url,
);
const index = JSON.parse(
  fs.readFileSync(new URL("automation-index.json", base)),
);
assert.equal(new Set(index.pages.map((p) => p.route)).size, index.counts.union);
for (const p of index.pages) {
  if (p.optionsFile) {
    const sweep = JSON.parse(fs.readFileSync(new URL(p.optionsFile, base)));
    assert.equal(
      sweep.route,
      JSON.parse(fs.readFileSync(new URL(p.file, base))).route,
    );
    assert(sweep.controls.length > 0);
  }
  if (p.file) {
    assert(fs.existsSync(new URL(p.file, base)));
    assert(!p.gaps.includes("http_401"));
  }
  for (const ref of p.atlas)
    assert(fs.existsSync(new URL("../published/atlas/" + ref, base)));
}
for (const [prefix, suffix] of [
  ["/marketing/list-builder", "new-list"],
  ["/settings/global-settings/service-plans", "create"],
  ["/settings/global-settings/survey-questions", "create"],
  ["/settings/global-settings/organisation-groups", "add"],
  ["/settings/global-settings/coupon", "add"],
]) {
  const files = ["{id}", suffix].map(
    (s) => index.pages.find((p) => p.route === prefix + "/" + s)?.file,
  );
  assert(files.every(Boolean));
  assert.notEqual(...files);
}
const followup = JSON.parse(fs.readFileSync(new URL("followup.json", base)));
assert.equal(followup.rows.length, 116);
assert.equal(followup.records.length, 9);
for (const record of followup.records)
  assert(record.file && record.controls > 0);
for (const r of followup.rows) {
  assert(r.optionsFile);
  const page = index.pages.find((p) => p.route === r.route);
  const x = JSON.parse(fs.readFileSync(new URL(page.file, base)));
  const missing = x.state.elements.filter(
    (e) =>
      e.role === "tab" &&
      e.selected === "false" &&
      !e.disabled &&
      !x.openings.some((o) => o.trigger.id === e.locator?.id),
  );
  assert.equal(missing.length, 0);
}
const audit = JSON.parse(
  fs.readFileSync(new URL("dependency-report.json", base)),
);
assert.equal(audit.summary.targets, 61);
assert.equal(audit.summary.revisited, 61);
assert.equal(audit.summary.dialogs, 18);
assert.equal(audit.summary.more_states.initial, 29);
assert.equal(audit.summary.options_partial.initial, 46);
for (const r of audit.rows) {
  const row = followup.rows.find((x) => x.route === r.route);
  assert.deepEqual(
    r.remaining,
    r.initial.filter((g) => row.remaining.includes(g)),
  );
  for (const path of Object.values(r.files)) {
    const snapshot = JSON.parse(fs.readFileSync(new URL(path, base)));
    assert.equal(snapshot.route, r.route);
    if (snapshot.close)
      assert(
        snapshot.close.identityMatch &&
          snapshot.close.count === 1 &&
          snapshot.destination,
      );
    for (const c of snapshot.steps || []) {
      if (c.selection === "clicked")
        assert(
          c.option.identityMatch &&
            c.option.count === 1 &&
            (c.trigger || c.runtimeOnly),
        );
      if (c.search && c.rendered) assert(c.searchInput && !c.exhaustive);
    }
  }
}
for (const record of followup.records.filter((r) => r.recordOptions)) {
  const snapshot = JSON.parse(
    fs.readFileSync(new URL(record.recordOptions, base)),
  );
  assert.equal(snapshot.route, record.route);
}
const system = JSON.parse(fs.readFileSync(new URL("system-report.json", base)));
assert.equal(system.summary.targets, 66);
assert.equal(system.summary.revisited, 66);
assert.equal(system.summary.more_states.initial, 12);
assert.equal(system.summary.options_partial.initial, 58);
assert.equal(system.summary.expectedTabs, 29);
for (const row of system.rows) {
  const page = index.pages.find((p) => p.route === row.route);
  assert.deepEqual(row, page.system);
  assert.deepEqual(
    row.remaining,
    row.initial.filter((g) => page.gaps.includes(g)),
  );
  if (row.runtimeGroup) {
    const snapshot = JSON.parse(
      fs.readFileSync(new URL(row.runtimeGroup.file, base)),
    );
    for (const offset of row.runtimeGroup.offsets) {
      const item = (snapshot.controls || snapshot.steps)[offset];
      assert(
        item.runtimeOnly && item.local && item.rendered && item.reachedEnd,
      );
    }
  }
  for (const list of row.lists.filter((c) => c.file)) {
    const payload = JSON.parse(fs.readFileSync(new URL(list.file, base)));
    const observed = (payload.controls || payload.steps)[list.offset];
    assert.equal(payload.route, page.route);
    assert.equal(observed.local.refs.length, list.rendered);
    assert.equal(observed.redacted, list.hidden);
    assert(observed.reachedEnd && !observed.stalled && !observed.loading);
    assert(!JSON.stringify(payload).includes('"transient":'));
  }
  for (const obs of row.observations) {
    const scan = JSON.parse(fs.readFileSync(new URL(obs.file, base)));
    const data = JSON.stringify(scan);
    assert(
      !/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}|[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|https?:\/\//i.test(
        data,
      ),
    );
  }
}
const b = await chromium.launch();
try {
  const p = await b.newPage(),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.name));
  p.setDefaultTimeout(5000);
  await p.goto(
    new URL(
      "../knowledge/siliconstack-dev-adelaide/super-admin/automation.html",
      import.meta.url,
    ).href,
  );
  const n = await p.locator("nav button").count();
  assert.equal(n, index.counts.union);
  await p.locator("#search").fill("create-by-vn");
  assert.equal(await p.locator("nav button").count(), 1);
  assert((await p.locator("article code").count()) > 0);
  await p.locator("#search").fill("");
  for (const [filter, expected] of [
    ["options", index.counts.followup.observations],
    ["system", system.summary.targets],
    ...Object.entries(system.summary.byCoverage),
    ["bound", index.counts.followup.recordTemplates],
    ["partial", index.counts.issues.options_partial],
    ["states", index.counts.issues.more_states],
  ]) {
    await p.locator("#filter").selectOption(filter);
    assert.equal(await p.locator("nav button").count(), expected);
  }
  await p.locator("#filter").selectOption("open");
  assert((await p.locator("nav button").count()) > 0);
  await p.locator("#filter").selectOption("gap");
  assert.equal(await p.locator("article").count(), 0);
  await p.locator("#filter").selectOption("");
  for (const el of await p.locator("nav button").all()) {
    const expected = (await el.textContent()).replace(/^○ /, "");
    await el.click();
    assert.equal(await p.locator("section h2").textContent(), expected);
  }
  assert.deepEqual(errors, []);
  console.log("Rendered all routes and checked filters", n);
} finally {
  await b.close();
}
