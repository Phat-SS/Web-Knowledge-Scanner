import { fixtureRef } from "./local-options.mjs";
import { candidate, options } from "./follow-options.mjs";
import { verify } from "../dist/capture.js";
import { locate } from "../dist/locate.js";
const panel = ".ant-select-dropdown:visible";
const views = ":is(main,.ant-layout-content,.ant-modal,.ant-drawer)";
const dropdown = views + " .ant-select-selector:visible";
const named = (f) =>
  views +
  " .ant-form-item:has(.ant-form-item-label label:text-is(" +
  JSON.stringify(f) +
  ")) .ant-select-selector:visible";
const rules = [
  [
    /create-by-vn$/,
    [
      ["Country", "Australia"],
      ["State/ Territory", "South Australia"],
      ["Suburb", null, "Ade"],
      ["Make", true],
      ["Series / Model", true],
      ["Year", true],
      ["Vehicle Interior Color"],
      ["Vehicle Exterior Color"],
      ["Classification Type", true],
      ["Lead Type", true],
      ["Lead Score"],
    ],
  ],
  [
    /store-management\/create$/,
    [
      ["State", "South Australia"],
      ["Suburb", true],
      ["Postcode"],
      ["Suburb", true, "Ade"],
      ["Postcode"],
    ],
  ],
  [
    /satisfaction-service-link\/create$/,
    [["Make", "MINI", "MINI"], ["Dealership"]],
  ],
  [
    /setup-wizard/,
    [
      ["Country", "Australia"],
      ["Timezone"],
      ["Name"],
      ["State/ Territory"],
      ["Suburb"],
      ["Postcode"],
    ],
  ],
  [/variable-management\/create$/, [["Group", true], ["Mapping Field"]]],
  [
    /touchpoints\//,
    [
      ["Department", "Service"],
      ["Amenity Category"],
      ["Campaign Category", true],
      ["Subcategory"],
      ["Zalo OA"],
      ["Send email to"],
    ],
  ],
  [/templates\//, [["Type", true], ["Touchpoint"]]],
  [/benefits\/create$/, [["Tier"]]],
  [/global-assets$|sss-alert/, [["filter", true], ["dependent"]]],
  [/wep-email/, [["unknown"]]],
];
export async function probe({ p, prev, row, gate, result }) {
  const steps = (result.steps = []);
  const popup = p.locator(panel);
  let plan = rules.find(([re]) => re.test(row.route))?.[1];
  if (process.argv.includes("--variants")) {
    if (row.route.includes("satisfaction-service-link"))
      plan = [["Make", "MINI"], ["Dealership"]];
    if (row.route.includes("setup-wizard"))
      plan = [
        ["Country", "Australia"],
        ["Timezone"],
        ["Name"],
        ["State/ Territory"],
        ["Suburb"],
        ["Postcode"],
      ];
    if (row.route.includes("store-management"))
      plan = [
        ["State", "South Australia"],
        ["Suburb", true, "Ade"],
        ["Postcode"],
      ];
  }
  const alternate =
    process.argv.includes("--alternate") ||
    process.argv.includes("--system-parents") ||
    process.argv.includes("--system-stable");
  if (alternate) {
    if (row.route.includes("setup-wizard"))
      plan = [
        ["Country", "New Zealand"],
        ["Timezone"],
        ["Country", "Australia"],
        ["Timezone"],
        ["Name"],
        ["State/ Territory"],
        ["Suburb"],
        ["Postcode"],
      ];
    if (row.route.includes("satisfaction-service-link"))
      plan = [
        ["Dealership", null, "Adelaide"],
        ["Make", "BMW"],
        ["Dealership"],
      ];
    if (row.route.includes("create-by-vn"))
      plan = [
        ["Classification Type", true],
        ["Make", true],
        ["Series / Model", true],
        ["Year", true],
        ["Vehicle Interior Color"],
        ["Vehicle Exterior Color"],
        ["Lead Type", true],
        ["Lead Score"],
      ];
    if (row.route.includes("touchpoints"))
      plan = [
        ["Department", true],
        ["Amenity Category"],
        ["Zalo OA", null, "Ade"],
      ];
    if (row.route.includes("sss-alert")) plan = [["dependent", null, "Ade"]];
    if (row.route.includes("wep-email")) plan = [["unknown", null, "Ade"]];
    if (row.route.includes("benefits")) plan = [["Tier", null, "Gold"]];
  }
  if (process.argv.includes("--country")) {
    if (row.route.includes("setup-wizard"))
      plan = [
        ["Country", "Singapore"],
        ["Timezone"],
        ["Country", "Australia"],
        ["Timezone"],
        ["Name"],
        ["State/ Territory"],
        ["Suburb"],
        ["Postcode"],
      ];
    if (row.route.includes("satisfaction-service-link"))
      plan = [
        ["Dealership", null, "MINI"],
        ["Dealership", null, "Ade"],
        ["Dealership", null, "Garage"],
      ];
    if (row.route.includes("benefits")) plan = [["Tier"]];
  }
  if (process.argv.includes("--vehicle"))
    plan = [
      ["Classification Type", true],
      ["Payment Method", true],
      ["Make", "MINI"],
      ["Series / Model", true],
      ["Year", "2023"],
      ["Vehicle Interior Color"],
      ["Vehicle Exterior Color"],
      ["Year", "2020"],
      ["Vehicle Interior Color"],
      ["Vehicle Exterior Color"],
      ["Lead Type"],
      ["Lead Score"],
    ];
  if (
    process.argv.includes("--system-parents") ||
    process.argv.includes("--system-stable")
  ) {
    if (row.route.includes("setup-wizard"))
      plan = [
        ["Country", "Singapore"],
        ["Timezone"],
        ["Country", "Australia"],
        ["Timezone"],
        ["Name"],
        ["State/ Territory"],
        ["Suburb"],
        ["Postcode"],
      ];
    if (row.route.includes("satisfaction-service-link"))
      plan = [
        ["Dealership", null, "Ad"],
        ["Dealership", null, "MIN"],
        ["Make", "MINI"],
        ["Dealership"],
      ];
    if (row.route.includes("create-by-vn"))
      plan = [
        ["Country", "Australia"],
        ["State/ Territory", "South Australia"],
        ["Suburb", true, "Ade"],
        ["Classification Type", true],
        ["Make", "MINI"],
        ["Series / Model", true],
        ["Year", true],
        ["Vehicle Interior Color"],
        ["Vehicle Exterior Color"],
        ["Lead Type", true],
        ["Lead Score"],
        ["Payment Method"],
      ];
    if (row.route.includes("store-management"))
      plan = [
        ["State", "South Australia"],
        ["Suburb", true, "Ade"],
        ["Postcode"],
      ];
    if (row.route.includes("touchpoints/"))
      plan = [
        ["Department", "Marketing"],
        ["Amenity Category"],
        ["Zalo OA"],
        ["Send email to"],
      ];
    if (row.route.includes("benefits")) plan = [["Tier"]];
  }
  if (!plan) throw Error("plan");
  const handles = await p.locator(dropdown).elementHandles();
  const initial = [];
  for (const h of handles) {
    const { meta, trigger, ephemeral } = await candidate(p, h);
    initial.push({ h, meta, trigger, ephemeral });
  }
  result.inventory = initial.map(({ meta, trigger, ephemeral }) => ({
    disabled: meta.disabled,
    overlay: meta.overlay,
    trigger: ephemeral ? undefined : trigger,
    runtimeOnly: ephemeral || undefined,
  }));
  for (const [field, choose, search] of plan) {
    const old = prev.controls.filter(
      (c) =>
        c.field === field ||
        (!c.field &&
          !c.pageSize &&
          (field === "filter"
            ? c.rendered > 0
            : field === "dependent" && c.status === "empty")),
    );
    const prior = old.length === 1 ? old[0].trigger : null;
    let matching = [];
    if (prior) {
      const l = locate(p, prior);
      if (
        (await l.count()) === 1 &&
        (await l.isVisible()) &&
        (await l.evaluate((n) => n.matches(".ant-select-selector")))
      )
        matching = await l.elementHandles();
    }
    if (!matching.length) {
      matching = await p.locator(named(field)).elementHandles();
      if (field === "Country" && matching.length > 1)
        matching = await p
          .locator(named(field) + ":not(.ant-select-disabled *)")
          .elementHandles();
    }
    if (field === "Country" && row.route.includes("setup-wizard"))
      matching = initial
        .filter((i) => !i.meta.disabled && i.meta.field?.trim() === "Country")
        .map((i) => i.h);
    if (
      !matching.length &&
      field === "dependent" &&
      prior == null &&
      row.route.includes("sss-alert")
    ) {
      const parent = prev.controls.find((c) => c.trigger && c.rendered);
      if (parent) {
        const parentHandle = initial.find(
          (i) => i.meta.safe && i.trigger && !i.ephemeral,
        );
        if (parentHandle)
          matching = initial
            .filter((i) => i.meta.safe && i.h !== parentHandle.h)
            .map((i) => i.h);
      }
    }
    if (field === "unknown")
      matching = initial
        .filter((i) => !i.meta.pageSize && !i.meta.disabled)
        .map((i) => i.h);
    if (!matching.length || (matching.length !== 1 && field !== "unknown")) {
      steps.push({ field, status: "ambiguous_or_absent" });
      continue;
    }
    for (const h of matching) {
      await gate();
      if (await popup.count()) throw Error("overlay");
      const step = { field, search, status: "unresolved" };
      steps.push(step);
      try {
        const { meta, trigger, ephemeral } = await candidate(p, h, {
          locator: prior,
        });
        if (!ephemeral) step.trigger = trigger;
        else step.runtimeOnly = true;
        if (meta.disabled) {
          step.status = "disabled";
          continue;
        }
        if (
          !meta.safe ||
          meta.covered ||
          !trigger?.identityMatch ||
          trigger.count !== 1
        )
          continue;
        step.searchable = await h.evaluate(
          (n) => !!n.querySelector("input:not([readonly]):not([disabled])"),
        );
        await gate();
        await h.click({ timeout: 3000 });
        await popup.waitFor({ timeout: 2500 });
        if (search) {
          if (!step.searchable) {
            step.status = "no_search";
            continue;
          }
          const input = h.$("input:not([readonly]):not([disabled])");
          const ih = await input;
          const iv = await verify(
            p,
            {
              strategy: "css",
              value:
                ".ant-select-open .ant-select-selector input:not([readonly]):not([disabled]):visible",
            },
            ih,
          );
          if (iv.count !== 1 || !iv.identityMatch) continue;
          step.searchInput = iv;
          await gate();
          await ih.fill(search, { timeout: 2500 });
        }
        await p.waitForTimeout(search ? 3000 : 950);
        const data = await options(
          p,
          gate,
          field,
          [],
          process.argv.includes("--indexed") ? row.route : "",
        );
        Object.assign(step, data);
        step.status =
          data.rendered && data.reachedEnd && !data.loading
            ? "end_observed"
            : data.empty
              ? "empty"
              : "partial";
        step.exhaustive =
          step.status === "end_observed" &&
          !data.duplicate &&
          !data.redacted &&
          !search;
        if (!choose || !data.rendered || data.loading) continue;
        await p.waitForTimeout(250);
        const css =
          panel +
          " .ant-select-item-option:visible:not(.ant-select-item-option-disabled)";
        if (typeof choose === "string" && data.rendered > 10) {
          await gate();
          await popup.evaluate(async (root, target) => {
            const list = root.querySelector(".rc-virtual-list-holder");
            if (!list) return;
            list.scrollTop = 0;
            for (let i = 0; i < 90; i++) {
              await new Promise((r) =>
                requestAnimationFrame(() => requestAnimationFrame(r)),
              );
              if (
                [
                  ...root.querySelectorAll(".ant-select-item-option-content"),
                ].some(
                  (el) =>
                    el.textContent.trim().toLowerCase() ===
                    target.toLowerCase(),
                )
              )
                break;
              if (list.scrollTop + list.clientHeight >= list.scrollHeight - 1)
                break;
              list.scrollTop += Math.max(
                1,
                Math.floor(list.clientHeight * 0.67),
              );
            }
          }, choose);
        }
        const valid = [];
        step.candidates = await p.locator(css).count();
        for (const item of await p.locator(css).elementHandles()) {
          const name = await item.evaluate((n) =>
            n
              .querySelector(".ant-select-item-option-content")
              ?.textContent.trim(),
          );
          if (
            !name ||
            name.length > 120 ||
            /[\x00-\x1f]/.test(name) ||
            /^(?:add|create|new |remove|delete|all$|select all)/i.test(name)
          )
            continue;
          const selected = await item.evaluate((n) =>
            n.classList.contains("ant-select-item-option-selected"),
          );
          if (
            choose === true
              ? selected
              : name.toLowerCase() !== choose.toLowerCase()
          )
            continue;
          for (const value of [
            css + ":has-text(" + JSON.stringify(name) + ")",
            css + "[title=" + JSON.stringify(name) + "]",
            css +
              ":has(.ant-select-item-option-content:text-is(" +
              JSON.stringify(name) +
              "))",
          ]) {
            const v = await verify(p, { strategy: "css", value }, item);
            if (v.count === 1 && v.identityMatch) {
              valid.push({ name, item, selected });
              break;
            }
          }
        }
        const sorted = valid.sort((a, b) => a.name.localeCompare(b.name, "en"));
        const chosen = alternate ? sorted.pop() : sorted.shift();
        if (!chosen) {
          step.selection = "no_match";
          continue;
        }
        const { item, name, selected } = chosen;
        await gate();
        if (!selected) await item.click({ timeout: 3000 });
        step.selection = selected ? "already_selected" : "clicked";
        step.option = {
          ref: data.local ? fixtureRef(data.local, name)?.ref : undefined,
          label: data.labels.includes(name) ? name : undefined,
          policy:
            choose === true
              ? alternate
                ? "enabled_unique_visible_reverse_alphabetical"
                : "enabled_unique_visible_alphabetical"
              : "exact",
          count: 1,
          identityMatch: true,
        };
        await p.waitForTimeout(alternate ? 2200 : 1000);
        await gate();
      } catch {
        step.error = "interaction_incomplete";
      } finally {
        await gate();
        if (await popup.count()) {
          if (
            await h.evaluate(
              (n) =>
                !!n.closest(".ant-select-open") &&
                n.contains(document.activeElement),
            )
          )
            await p.keyboard.press("Tab");
          await p.waitForTimeout(350);
          if (
            (await popup.count()) &&
            (await h.evaluate((n) => !!n.closest(".ant-select-open")))
          )
            await h.click({ timeout: 2000 });
          if (
            !(await popup.waitFor({ state: "hidden", timeout: 2200 }).then(
              () => true,
              () => false,
            ))
          ) {
            step.error = "popup_still_visible";
            return;
          }
        }
      }
    }
  }
}
