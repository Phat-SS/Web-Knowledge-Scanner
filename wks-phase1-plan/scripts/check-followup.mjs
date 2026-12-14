import { fixtureRef, resolveLocalOption } from "./local-options.mjs";
import { probe } from "./parent-fields.mjs";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { template, sameRecord } from "./bind-records.mjs";
import { options } from "./follow-options.mjs";
const origin = "https://crm.siliconstack.com.au";
const c = {
  application: {
    allowedOrigins: [origin],
    allowedPathPrefixes: [
      "/customers/customer-list",
      "/call-centre",
      "/settings/global-settings",
    ],
    semanticQueryKeys: ["tab"],
  },
  security: { deniedPathPrefixes: [] },
};
assert.equal(
  template(c, origin + "/customers/customer-list/1234567/vehicles"),
  "/customers/customer-list/{id}/vehicles",
);
assert.equal(
  template(c, origin + "/call-centre/crc-rep/fixture%40example.com"),
  "/call-centre/crc-rep/{rep}",
);
assert.equal(
  template(
    c,
    origin +
      "/settings/global-settings/add-remove-user/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  ),
  "/settings/global-settings/add-remove-user/{id}",
);
for (const u of [
  "https://example.com/customers/customer-list/123/details",
  origin + "/customers/customer-list/123/delete",
  origin + "/customers/customer-list/123/details?token=x",
  origin + "/call-centre/crc-rep/fixture%40example.com/other",
  origin + "/settings/organisation-settings/type-of-customer",
])
  assert.equal(template(c, u), undefined);
const rep = origin + "/call-centre/crc-rep/fixture%40example.com";
assert(sameRecord(c, rep, rep.replace("%40", "@") + "?tab=overview"));
assert(!sameRecord(c, rep, rep.replace("fixture", "different")));
assert(!sameRecord(c, rep, rep + "?token=x"));
assert(
  !sameRecord(
    c,
    rep,
    "https://outside.test/call-centre/crc-rep/fixture%40example.com",
  ),
);
const dateRange = encodeURIComponent(
  encodeURIComponent("2026-01-01T00:00:00.000Z,2026-01-02T00:00:00.000Z"),
);
assert(sameRecord(c, rep, rep + "?CreatedAt=" + dateRange));
assert(!sameRecord(c, rep, rep + "?CreatedAt=other"));
assert(
  !sameRecord(c, rep, rep + "?CreatedAt=" + dateRange + "&token=credential"),
);
const b = await chromium.launch();
try {
  const p = await b.newPage();
  await p.setContent(
    '<div class="ant-select-dropdown"><div class="rc-virtual-list-holder" style="height:68px;overflow:auto">' +
      ["Active", "Inactive", "Fixture Person", "Yes", "No", "By VIN"]
        .map(
          (label) =>
            '<div class="ant-select-item-option" style="height:30px"><span class="ant-select-item-option-content">' +
            label +
            "</span></div>",
        )
        .join("") +
      "</div></div>",
  );
  let checks = 0;
  const actual = await options(p, async () => {
    checks++;
  });
  assert.equal(checks, 1);
  const indexed = await options(p, async () => {}, "", [], "/test");
  assert(!JSON.stringify(indexed).includes("Fixture Person"));
  const named = fixtureRef(indexed.local, "Fixture Person");
  assert(named?.enabled);
  assert.equal(fixtureRef(indexed.local, "Not present"), undefined);
  assert.equal(indexed.local.refs.length, 6);
  const found = await resolveLocalOption(p, async () => {}, indexed, named.ref);
  assert.equal((await found.textContent()).trim(), "Fixture Person");
  await assert.rejects(
    resolveLocalOption(p, async () => {}, indexed, "invalid"),
    /Unavailable/,
  );
  const second = await options(p, async () => {}, "", [], "/other");
  assert.notEqual(fixtureRef(second.local, "Fixture Person").ref, named.ref);
  await found.dispose();
  assert.throws(
    () => fixtureRef({ ...indexed.local, keyId: "bad" }, "Fixture Person"),
    /mismatch/,
  );
  await assert.rejects(
    resolveLocalOption(
      p,
      async () => {
        throw Error("scope changed");
      },
      indexed,
      named.ref,
    ),
    /scope changed/,
  );
  await p
    .getByText("Fixture Person", { exact: true })
    .evaluate((n) =>
      n.parentElement.classList.add("ant-select-item-option-disabled"),
    );
  await assert.rejects(
    resolveLocalOption(p, async () => {}, indexed, named.ref),
    /no longer unique and enabled/,
  );
  await p
    .getByText("Fixture Person", { exact: true })
    .evaluate((n) =>
      n.parentElement.classList.remove("ant-select-item-option-disabled"),
    );
  assert.equal(actual.rendered, 6);
  assert.equal(actual.availability, "111111");
  const fixture = await options(p, async () => {}, "", [
    "Fixture Person",
    "Absent",
  ]);
  assert.deepEqual(fixture.fixtureMatches, ["enabled", "not_observed"]);
  assert(!JSON.stringify(fixture).includes("Fixture Person"));
  await assert.rejects(
    options(
      p,
      async () => {
        throw Error("wrong destination");
      },
      "",
      ["Fixture Person"],
    ),
    /wrong destination/,
  );
  assert.equal(actual.redacted, 1);
  assert(actual.steps > 0 && actual.reachedEnd);
  assert(!JSON.stringify(actual).includes("Fixture Person"));
  assert.deepEqual(actual.labels, [
    "Active",
    "Inactive",
    "Yes",
    "No",
    "By VIN",
  ]);
  await p.setContent(
    '<div class="ant-select-dropdown">' +
      ["Active", "Active", "Inactive"]
        .map(
          (s) =>
            '<div class="ant-select-item-option"><span class="ant-select-item-option-content">' +
            s +
            "</span></div>",
        )
        .join("") +
      "</div>",
  );
  const dup = await options(p, async () => {}, "", [], "/test");
  const repeated = fixtureRef(dup.local, "Active");
  assert(repeated.ambiguous);
  await assert.rejects(
    resolveLocalOption(p, async () => {}, dup, repeated.ref),
    /Unavailable/,
  );
  assert(
    await resolveLocalOption(
      p,
      async () => {},
      dup,
      fixtureRef(dup.local, "Inactive").ref,
    ),
  );
  await p.setContent(`<main>
  <div class="ant-form-item"><div class="ant-form-item-label"><label>Group</label></div>
  <div class="ant-select"><div class="ant-select-selector" id="group">Choose</div></div></div>
  <div class="ant-form-item"><div class="ant-form-item-label"><label>Mapping Field</label></div>
  <div id="child" class="ant-select ant-select-disabled"><div class="ant-select-selector" id="mapping">Values</div></div></div>
  <div class="ant-select-dropdown" style="display:none"><div class="ant-select-item-option"><div class="ant-select-item-option-content"><span>Fixture Person</span></div></div></div>
  <script>
    const popup=document.querySelector(".ant-select-dropdown");
    group.onclick=()=>popup.style.display="block";
    popup.onclick=()=>{popup.style.display="none";child.classList.remove("ant-select-disabled")};
    mapping.onclick=()=>{popup.style.display="block";popup.querySelector("span").textContent="Active"};
    mapping.parentElement.addEventListener("click",()=>mapping.parentElement.classList.add("ant-select-open"));
    mapping.addEventListener("click",()=>{if(mapping.dataset.open)popup.style.display="none";mapping.dataset.open="yes"});
  </script></main>`);
  const result = {};
  await probe({
    p,
    prev: { controls: [] },
    row: { route: "/settings/global-settings/variable-management/create" },
    gate: async () => {},
    result,
  });
  assert.equal(result.steps[0].selection, "clicked");
  assert.deepEqual(result.steps[1].labels, ["Active"]);
  assert(!JSON.stringify(result).includes("Fixture Person"));
  console.log(
    "Record scope, dropdown traversal, deduplication and redaction passed",
  );
} finally {
  await b.close();
}
