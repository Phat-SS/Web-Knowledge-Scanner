import { indexLabels } from "./local-options.mjs";
import { gaps, visitTabs } from "./follow-tabs.mjs";
import fs from "node:fs";
import { atomic } from "../dist/files.js";
import { hash } from "../dist/config.js";
import { verify, ready } from "../dist/capture.js";
import { checkPage, visitProtected } from "../dist/auth.js";
import { routeUrl } from "../dist/policy.js";
import { structuralFallback } from "../dist/extract.js";
import { locate } from "../dist/locate.js";

const scope =
  ":is(main,[role=main],.ant-layout-content,.ant-modal,.ant-drawer,.ant-popover,.ant-dropdown)";
const dropdown = scope + " .ant-select-selector:visible";
const panel = ".ant-select-dropdown:visible";
const read = (f) => JSON.parse(fs.readFileSync(f));
export async function candidate(p, h, e) {
  const meta = await h.evaluate((n) => {
    const input = n.closest(".ant-select")?.querySelector("input");
    return {
      pageSize: !!n.closest(".ant-pagination"),
      field: n
        .closest(".ant-form-item")
        ?.querySelector(".ant-form-item-label label")
        ?.textContent.trim(),
      placeholder: n
        .querySelector(".ant-select-selection-placeholder")
        ?.textContent.trim(),
      disabled: !!n.closest(".ant-select-disabled"),
      overlay: !!n.closest(".ant-modal,.ant-drawer"),
      id: input?.id,
      safe: !n.closest("tbody,[role=row],a,button,.ant-select-disabled"),
    };
  });
  const choices = [];
  if (e?.locator) choices.push(e.locator);
  const add = (value) => choices.push({ strategy: "css", value });
  if (meta.pageSize)
    meta.covered =
      (await p
        .locator(
          ".ant-modal-wrap:visible,.ant-drawer-mask:visible,.ant-modal-mask:visible,[role=dialog]:visible",
        )
        .count()) > 0;
  if (
    meta.pageSize &&
    (await p.locator(".ant-modal:visible,.ant-drawer-content:visible").count())
  )
    meta.covered = true;
  if (meta.pageSize) add(".ant-pagination .ant-select-selector:visible");
  if (!meta.pageSize)
    add(
      ".ant-select:not(.ant-pagination-options-size-changer) .ant-select-selector:visible",
    );
  if (
    !meta.overlay &&
    (await p.locator(".ant-modal:visible,.ant-drawer-content:visible").count())
  ) {
    const covered = await h.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return !!document
        .elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
        ?.closest(".ant-modal-root,.ant-drawer,.ant-modal-wrap");
    });
    if (covered) meta.covered = true;
  }
  if (
    /^[a-zA-Z][a-zA-Z_.-]{1,60}$/.test(meta.id || "") &&
    !/^rc-/.test(meta.id)
  )
    add('.ant-select-selector:has(input[id="' + meta.id + '"])');
  for (const prefix of [
    "",
    ".ant-modal:visible ",
    ".ant-drawer:visible ",
    "main ",
  ]) {
    if (/^[A-Za-z &()/*-]{2,65}$/.test(meta.field || ""))
      add(
        prefix +
          ".ant-form-item:has(.ant-form-item-label:has-text(" +
          JSON.stringify(meta.field) +
          ")) .ant-select-selector:visible",
      );
    if (
      /^(?:Select|Choose|Please select|All|Search|Filter)[A-Za-z &()/-]{0,45}$/i.test(
        meta.placeholder || "",
      )
    )
      add(
        prefix +
          ".ant-select-selector:has(.ant-select-selection-placeholder:text-is(" +
          JSON.stringify(meta.placeholder) +
          ")):visible",
      );
  }
  const contextual = await h.evaluate((el) => {
    const found = [];
    const safe =
      /^(?:from|to|start|end|grouping|group|brand|status|type|organisation|dealer|dealer group|department|model|year|month|day|date|campaign|campaign type|category|country|state|all|all brands|all dealers|all groups|all types|all campaigns|all statuses|time zone|time period|period|recipient|region|vehicle|source|assignee|assigned to|owner|sales|service|team|location|make|filter|select|select all|select group|select type|select year|select month|week|view|lead source|lead type|email|role|select organisation|all organisations|select a dealer|all departments|all locations)$/i;
    for (
      let n = el.parentElement, i = 0;
      n && i < 5;
      n = n.parentElement, i++
    ) {
      for (const label of n.querySelectorAll(
        "label,.ant-select-selection-item,.ant-select-selection-placeholder,span,strong",
      )) {
        const name = label.textContent.trim();
        if (!safe.test(name)) continue;
        const base = label.matches(".ant-select-selection-item")
          ? ".ant-select-selection-item"
          : label.localName;
        const leaf = base + ":text-is(" + JSON.stringify(name) + ")";
        if (el.contains(label))
          found.push(".ant-select-selector:has(" + leaf + "):visible");
        else if (n.querySelectorAll(".ant-select-selector").length === 1)
          found.push(
            n.localName + ":has(" + leaf + ") .ant-select-selector:visible",
          );
      }
    }
    return [...new Set(found)].slice(0, 12);
  });
  for (const selector of contextual) add(selector);
  add(dropdown);
  const fallback = await h.evaluate(structuralFallback, { routes: [] });
  for (const css of fallback) add(css);
  const structural = await h.evaluate((el) => {
    const out = [];
    for (
      let n = el.parentElement;
      n && !n.matches("body");
      n = n.parentElement
    ) {
      for (const cls of n.classList)
        if (
          /^(?:ant-|filter|select|wrapper|form|header|report|custom|calendar|group|input|container|search|month|year|type|status|time|date|period|column|dealer|location|brand|campaign|page)[a-z-]{1,50}$/.test(
            cls,
          ) &&
          !/(active|selected|hidden|open|focused|disabled)/.test(cls)
        )
          out.push("." + cls + " .ant-select-selector:visible");
    }
    return out;
  });
  for (const css of structural) add(css);
  for (const sel of choices) {
    const { id, count, status, identityMatch, ...selector } = sel;
    const v = await verify(p, selector, h);
    if (v.identityMatch) return { trigger: v, meta };
  }
  // The observed Ant control ID only identifies a node in this rendering.
  // It is never stored as a reusable selector, even after the identity check.
  if (/^rc[-_]select[-_]\d+$/.test(meta.id || "")) {
    const live = await verify(
      p,
      {
        strategy: "css",
        value: '.ant-select-selector:has(input[id="' + meta.id + '"])',
      },
      h,
    );
    if (live.count === 1 && live.identityMatch)
      return { trigger: live, meta, ephemeral: true };
  }
  return { meta };
}
export async function options(p, gate, field = "", fixtures = [], scope = "") {
  if (
    !Array.isArray(fixtures) ||
    fixtures.length > 1000 ||
    !fixtures.every((f) => typeof f === "string" && f.trim() && f.length <= 250)
  )
    throw Error("Invalid fixture list");
  if (fixtures.length) await gate();
  const pop = p.locator(panel);
  await pop.waitFor({ state: "visible", timeout: 2000 });
  await p
    .waitForFunction(
      () =>
        [
          ...document.querySelectorAll(
            ".ant-select-dropdown .ant-select-item-option,.ant-select-dropdown .ant-empty",
          ),
        ].some((el) => el.getClientRects().length),
      undefined,
      { timeout: 2500 },
    )
    .catch(() => {});
  const result = await pop.evaluate(
    async (root, { field, fixtures, index }) => {
      const dictionary = new Set();
      if (field === "Language" || field === "Country") {
        const fmt = new Intl.DisplayNames("en", {
          type: field === "Language" ? "language" : "region",
          fallback: "none",
        });
        for (const a of "abcdefghijklmnopqrstuvwxyz")
          for (const b of "abcdefghijklmnopqrstuvwxyz") {
            const label = fmt.of(
              field === "Language" ? a + b : (a + b).toUpperCase(),
            );
            if (label) dictionary.add(label);
          }
      }
      const categories =
        /^(?:internal|external|new vehicles?|used vehicles?|new cars|used cars|new vehicle sales|used vehicle sales|sales department|service department|finance|insurance|body shop|panel shop|aftersales|accessories|administration|customer service|marketing|utility|authentication|transactional|promotional|notification|annually|fortnightly|biweekly|semi-annually|once|one time|cash|lease|credit card|bank transfer|private|business|individual|company|consumer|corporate|percentage|fixed amount|amount|fixed|discount|voucher|top|bottom|left|right|middle|center|centre|header|footer|home|dashboard|image|video|file|audio|document|link|url|text|button|list|grid|all users|all agents|all campaigns|all departments|all locations|salesperson|agent|team|department|campaign|date|time|super admin|admin|user|administrator|read only|facebook|zalo|whats app|push notification|web|website|walk in|online|offline|direct|indirect|post|mail|letter|print|telephone|landline|voice|outgoing|incoming|overdue|in progress|not started|on hold|due today|upcoming|past due|tomorrow|next week|next month|last quarter|this financial year|last financial year|financial year|calendar year|year to date|last 12 months|this fortnight|last fortnight)$/i;
      const holder =
        root.querySelector(
          ".rc-virtual-list-holder,.rc-virtual-list-holder-inner",
        ) || root;
      const entries = new Map(),
        frame = () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          );
      const permitted =
        /^(?:by (?:name, email or phone|dms id|vin|ro number|deal number|appointment number|stock number|rego|note)|e-mail|direct mail|event|newsletter|marketing|standard|manual|automated|both|one.off|follow.up|quick campaign|general|prospecting|all (?:campaigns|statuses|types|leads|dealers|organisations|users|stages|sources|brands)|ytd|mtd|qtd|week to date|month to date|year to date|quarter to date|this quarter|last quarter|last (?:7|14|30|60|90) days|last (?:3|6|12) months|20(?:1[0-9]|2[0-9]|30)|monday|tuesday|wednesday|thursday|friday|saturday|sunday|english|french|chinese|vietnamese|spanish|german|italian|japanese|korean|inbound|outbound|new car|used car|contacted|completed|unsuccessful|successful|cancelled|unassigned|assigned|all time|monthly|weekly|daily|quarterly|annual|month to date|last 12 months|\d{1,3}(?:\s*\/\s*page)?|all|none|active|inactive|enabled|disabled|yes|no|archived|draft|pending|approved|rejected|open|closed|ready|new|standard|high|medium|low|ascending|descending|female|male|other|unknown|email|sms|phone|mobile|first name|last name|phone number|email address|customer name|full name|registration|vin|dms id|registration number|mobile number|vehicle registration|customer id|day|week|month|year|daily|weekly|monthly|yearly|today|yesterday|this week|last week|this month|last month|this year|last year|custom|sales|service|parts|after sales|whatsapp|call|australia|new zealand|australian capital territory|south australia|victoria|new south wales|western australia|queensland|tasmania|northern territory|january|february|march|april|may|june|july|august|september|october|november|december)$/i;
      const top = holder.scrollTop;
      const ambiguous = new Set(),
        positions = new Map();
      let duplicate = false;
      const start = performance.now();
      holder.scrollTop = 0;
      await frame();
      let reachedEnd = false,
        steps = 0,
        stalled = false;
      for (
        ;
        steps < 500 && root.isConnected && performance.now() - start < 30000;
        steps++
      ) {
        const batch = new Set();
        for (const n of root.querySelectorAll(
          ".ant-select-item-option,.ant-select-tree-treenode:not(.ant-select-tree-treenode-motion),.ant-cascader-menu-item",
        )) {
          const value =
            n
              .querySelector(
                ".ant-select-item-option-content,.ant-select-tree-title,.ant-cascader-menu-item-content",
              )
              ?.textContent.trim() || n.textContent.trim();
          if (index) {
            // Virtual rows overlap across adjacent batches. A label reappearing after
            // an intervening batch is ambiguous even when both rows never coexist.
            if (positions.has(value) && positions.get(value) < steps - 1)
              ambiguous.add(value);
            positions.set(value, steps);
          }
          if (batch.has(value)) ambiguous.add(value);
          duplicate = ambiguous.size > 0;
          batch.add(value);
          entries.set(value, {
            disabled: n.matches(".ant-select-item-option-disabled"),
            label:
              permitted.test(value) ||
              categories.test(value) ||
              dictionary.has(value) ||
              (field === "Make" &&
                /^(mini|bmw|toyota|audi|honda|hyundai|kia|ford|mazda|peugeot|volkswagen|volvo|nissan|mercedes-benz|suzuki|mitsubishi|subaru|renault|porsche|lexus|tesla|chevrolet|holden|jeep|land rover|jaguar|skoda|fiat|isuzu|dodge|chrysler|bentley|ferrari|alfa romeo|aston martin)$/i.test(
                  value,
                ))
                ? value
                : null,
          });
        }
        const old = holder.scrollTop;
        if (old + holder.clientHeight >= holder.scrollHeight - 2) {
          reachedEnd = true;
          break;
        }
        holder.scrollTop =
          old + Math.max(1, Math.floor(holder.clientHeight * 0.75));
        await frame();
        if (holder.scrollTop === old) {
          stalled = true;
          break;
        }
      }
      holder.scrollTop = top;
      const items = [...entries.values()];
      return {
        shape: items.length
          ? undefined
          : {
              listbox: !!root.querySelector("[role=listbox]"),
              menuItems: root.querySelectorAll("[role=option],[role=menuitem]")
                .length,
              textPresent: !!root.textContent.trim(),
              search: !!root.querySelector("input"),
              emptyState: !!root.querySelector(".ant-select-item-empty"),
              checkboxes: root.querySelectorAll("input[type=checkbox]").length,
            },
        fixtureMatches: fixtures.length
          ? fixtures.map((value) =>
              entries.has(value)
                ? entries.get(value).disabled
                  ? "disabled"
                  : "enabled"
                : "not_observed",
            )
          : undefined,
        deduplication: index ? "batch-overlap-v2" : undefined,
        transient: index
          ? [...entries.keys()].map((v) => ({
              value: v,
              ambiguous: ambiguous.has(v),
            }))
          : undefined,
        availability: items.map((x) => (x.disabled ? "0" : "1")).join(""),
        distinctLabels: true,
        duplicate,
        rendered: items.length,
        disabled: items.filter((x) => x.disabled).length,
        labels: items.map((x) => x.label).filter(Boolean),
        redacted: items.filter((x) => !x.label).length,
        reachedEnd,
        steps,
        stalled,
        loading: !!root.querySelector(".ant-spin-spinning"),
        empty: !!root.querySelector(".ant-empty"),
      };
    },
    { field, fixtures, index: !!scope },
  );
  const transient = result.transient;
  delete result.transient;
  await gate();
  if (scope && transient?.length)
    result.local = indexLabels(scope, transient, result.availability);
  return result;
}
export async function sweep(p, s, u, x, recordGate) {
  const gate =
    recordGate ||
    (async () => {
      await checkPage(p, s);
      if (routeUrl(s.config, p.url()) !== u) throw Error("changed");
    });
  const matched = new Set(),
    results = [];
  const hs = await p
    .locator(
      (process.argv.includes("--variants") ||
        process.argv.includes("--alternate")) &&
        x.route.endsWith("automation-monitoring")
        ? ".ant-pagination .ant-select-selector:visible"
        : dropdown,
    )
    .elementHandles();
  if (
    process.argv.includes("--left") ||
    (process.argv.includes("--system-stable") &&
      /global-assets\/upload$|opt-out\/add$|coupon\/|create-by-vn$/.test(
        x.route,
      ))
  )
    hs.reverse();
  const old = x.state.elements.filter((e) => e.kind === "dropdown");
  try {
    for (const h of hs) {
      const eInfo = await h.evaluate((el) => ({
        field:
          el
            .closest(".ant-form-item")
            ?.querySelector(".ant-form-item-label label")
            ?.textContent.trim() || "",
        overlay: !!el.closest(".ant-modal,.ant-drawer"),
      }));
      const possible = old.filter(
        (e) => e.field === eInfo.field && e.overlay === eInfo.overlay,
      );
      let e = possible.length === 1 ? possible[0] : null;
      if (!e)
        for (const item of possible.filter((e) => e.locator)) {
          const l = locate(p, item.locator);
          if (
            (await l.count()) === 1 &&
            (await l.evaluate((n, h) => n === h, h))
          ) {
            e = item;
            break;
          }
        }
      const { trigger, meta, ephemeral } = await candidate(p, h, e);
      const rec = {
        field: e?.field || "",
        pageSize: meta.pageSize,
        trigger: ephemeral ? undefined : trigger,
        runtimeOnly: ephemeral || undefined,
        overlay: meta.overlay,
      };
      const saved = x.prior?.find(
        (o) =>
          o.trigger &&
          o.trigger.id === rec.trigger?.id &&
          o.overlay === rec.overlay &&
          o.field === rec.field,
      );
      if (
        saved &&
        (saved.rendered ||
          saved.status === "partial" ||
          saved.status === "empty")
      ) {
        results.push(saved);
        continue;
      }
      results.push(rec);
      if (
        x.prior &&
        !meta.overlay &&
        (await p
          .locator(".ant-modal:visible,.ant-drawer-content:visible")
          .count())
      )
        meta.covered = true;
      if (meta.covered) {
        rec.status = "behind_overlay";
        continue;
      }
      if (meta.disabled) {
        rec.status = "disabled";
        continue;
      }
      if (!trigger || !meta.safe) {
        rec.status = "unresolved";
        continue;
      }
      if (matched.has(trigger.id)) {
        rec.status = "duplicate";
        continue;
      }
      matched.add(trigger.id);
      await gate();
      if (await p.locator(panel).count()) break;
      try {
        await h.click({ timeout: 4000 });
        const data = await options(
          p,
          gate,
          rec.field,
          [],
          process.argv.includes("--indexed") ? x.route : "",
        );
        Object.assign(rec, data);
        rec.status =
          data.reachedEnd && !data.loading && data.rendered
            ? "end_observed"
            : data.empty
              ? "empty"
              : "partial";
        rec.exhaustive =
          rec.status === "end_observed" &&
          data.redacted === 0 &&
          !data.duplicate;
      } catch {
        rec.status = "not_opened";
        if (
          !meta.overlay &&
          (await p
            .locator(
              ".ant-modal-wrap:visible,.ant-drawer-mask:visible,.ant-modal:visible,.ant-drawer-content:visible",
            )
            .count())
        )
          rec.status = "behind_overlay";
      }
      if (await p.locator(panel).count()) {
        try {
          if (
            process.argv.includes("--record-view") ||
            meta.overlay ||
            (process.argv.includes("--alternate") && meta.pageSize)
          ) {
            if (
              await h.evaluate((el) =>
                el
                  .closest(".ant-select")
                  ?.classList.contains("ant-select-open"),
              )
            )
              await h.click({ timeout: 1600 });
          } else if (process.argv.includes("--variants") && meta.pageSize)
            await p.keyboard.press("Tab");
          else await p.keyboard.press("Escape");
        } catch {
          break;
        }
        try {
          await p.locator(panel).waitFor({ state: "hidden", timeout: 1500 });
        } catch {
          break;
        }
      }
      await gate();
    }
  } finally {
    await Promise.all(hs.map((h) => h.dispose().catch(() => {})));
  }
  return results;
}
export async function follow({ run, s, base, allowed, display, file, seen }) {
  const root = base + "/super-admin",
    dir = root + "/options";
  fs.mkdirSync(dir, { recursive: true });
  const index = read(root + "/automation-index.json");
  const wanted = index.pages.filter((r) =>
    r.gaps.some((g) => ["more_states", "options_partial"].includes(g)),
  );
  const plan = root + "/option-plan.json";
  if (!fs.existsSync(plan))
    await atomic(
      root,
      "option-plan.json",
      JSON.stringify(
        wanted.map((r) => ({
          route: r.route,
          file: r.file,
          gaps: r.gaps.filter((g) =>
            ["more_states", "options_partial"].includes(g),
          ),
        })),
        null,
        2,
      ),
    );
  const tasks = read(plan);
  const queue = [...allowed].filter((u) => {
    if (!tasks.some((r) => root + "/" + r.file === file(u))) return false;
    const f = dir + "/" + hash(display(u)) + ".json";
    if (process.argv.includes("--empty"))
      return (
        fs.existsSync(f) &&
        read(f).controls.some(
          (o) => o.status === "partial" && o.rendered === 0 && o.trigger,
        )
      );
    if (process.argv.includes("--inventory"))
      return index.pages.some(
        (p) =>
          root + "/" + p.file === file(u) &&
          p.gaps.includes("inventory_changed"),
      );
    if (process.argv.includes("--state-gaps"))
      return gaps(read(file(u))).length > 0;
    if (!fs.existsSync(f)) return true;
    if (process.argv.includes("--left")) {
      if (gaps(read(file(u))).length) return true;
      const prev = read(f),
        old = read(file(u)).state.elements.filter(
          (e) => e.kind === "dropdown" && !e.disabled,
        );
      return (
        prev.controls.filter((c) => c.status !== "disabled").length <
          old.length ||
        prev.controls.some(
          (e) =>
            ["unresolved", "not_opened"].includes(e.status) ||
            (e.status === "partial" && e.rendered > 0),
        )
      );
    }
    return (
      process.argv.includes("--refine") &&
      read(f).controls.some(
        (e) =>
          !e.distinctLabels &&
          e.status !== "disabled" &&
          (!e.exhaustive || e.steps > 0),
      )
    );
  });
  console.log("queues", tasks.length, queue.length);
  let stop = false;
  async function worker(p) {
    let issues;
    p.on("response", (r) => {
      if (r.status() === 401) issues?.add("auth");
    });
    p.on("dialog", (d) => d.dismiss());
    while (!stop && queue.length) {
      const u = queue.shift(),
        x = read(file(u));
      issues = new Set();
      seen.set(p, issues);
      try {
        await visitProtected(p, s, u);
        const dest = routeUrl(s.config, p.url());
        if (!allowed.has(dest) || display(dest) !== new URL(x.resolved, u).href)
          throw Error("destination");
        await p
          .locator(dropdown)
          .evaluateAll((es) => es.length)
          .then(async (n) => {
            if (!n)
              await p
                .waitForFunction(
                  () =>
                    [...document.querySelectorAll(".ant-select-selector")].some(
                      (el) => el.getClientRects().length,
                    ),
                  undefined,
                  { timeout: 4000 },
                )
                .catch(() => {});
          });
        await ready(p, {
          ...s.config,
          browser: { ...s.config.browser, timeoutMs: 3200 },
        }).catch(() => issues.add("timeout"));
        if (process.argv.includes("--state-gaps")) {
          await visitTabs(p, s, allowed, x, issues, root);
          continue;
        }
        if (process.argv.includes("--empty")) {
          const path = dir + "/" + hash(display(u)) + ".json";
          const last = read(path);
          const gate = async () => {
            await checkPage(p, s);
            if (routeUrl(s.config, p.url()) !== dest || issues.has("auth"))
              throw Error("changed");
          };
          for (const r of last.controls.filter(
            (o) => o.status === "partial" && o.rendered === 0 && o.trigger,
          )) {
            if (routeUrl(s.config, p.url()) !== dest && !issues.has("auth")) {
              await visitProtected(p, s, u);
              await ready(p, s.config);
            }
            await gate();
            const selector = locate(p, r.trigger);
            if ((await selector.count()) !== 1 || !(await selector.isVisible()))
              continue;
            const h = await selector.elementHandle();
            try {
              const { count, status, id, identityMatch, ...sel } = r.trigger;
              if (
                !(await verify(p, sel, h)).identityMatch ||
                !(await h.evaluate(
                  (el) =>
                    el.matches(".ant-select-selector") &&
                    !el.closest(".ant-select-disabled,button,a,tbody"),
                ))
              )
                continue;
              await h.click({ timeout: 3000 });
              const data = await options(p, gate, r.field);
              Object.assign(r, data, {
                observedAt: new Date().toISOString(),
                status:
                  data.rendered && data.reachedEnd
                    ? "end_observed"
                    : data.empty || data.shape?.emptyState
                      ? "empty"
                      : "partial",
                exhaustive:
                  !!data.rendered &&
                  data.reachedEnd &&
                  !data.loading &&
                  !data.duplicate &&
                  !data.redacted,
              });
              await atomic(
                dir,
                hash(display(u)) + ".json",
                JSON.stringify(last, null, 2),
              );
              console.log("rechecked", x.route, r.field, r.rendered, r.status);
              // A second Escape may dismiss the drawer. Only leave focus by Tab on an empty list.
              if (r.overlay && r.status === "empty")
                await p.keyboard.press("Tab");
              else await p.keyboard.press("Escape");
              await p
                .locator(panel)
                .waitFor({ state: "hidden", timeout: 1500 });
            } finally {
              await h.dispose();
            }
          }
          continue;
        }
        if (process.argv.includes("--inventory")) {
          await p
            .waitForFunction(
              (count) =>
                [...document.querySelectorAll(".ant-select-selector")].filter(
                  (el) => el.getClientRects().length,
                ).length >= count,
              x.state.elements.filter((e) => e.kind === "dropdown").length,
              { timeout: 6500 },
            )
            .catch(() => issues.add("inventory_changed"));
          const prior = read(dir + "/" + hash(display(u)) + ".json");
          x.prior = prior.controls.map((o) => ({
            ...o,
            observedAt: o.observedAt || prior.observedAt,
          }));
        }
        const controls = await sweep(p, s, dest, x);
        await checkPage(p, s);
        if (issues.has("auth")) {
          stop = true;
          break;
        }
        if (routeUrl(s.config, p.url()) !== dest || !controls.length)
          throw Error("changed");
        const audit = {
          route: x.route,
          resolved: x.resolved,
          observedAt: new Date().toISOString(),
          issues: [...issues],
          controls,
        };
        const prev = dir + "/" + hash(display(u)) + ".json";
        if (x.prior) {
          for (const old of x.prior) {
            if (
              old.trigger &&
              !controls.some((e) => e.trigger?.id === old.trigger.id) &&
              old.field
            )
              controls.push(old);
          }
        }
        if (process.argv.includes("--left") && fs.existsSync(prev)) {
          const last = read(prev);
          for (const opt of last.controls.filter(
            (o) => o.trigger && o.rendered > 0,
          )) {
            const i = controls.findIndex(
              (e) => e.trigger?.id === opt.trigger.id,
            );
            if (i < 0)
              controls.push({
                ...opt,
                observedAt: opt.observedAt || last.observedAt,
              });
            else if (!controls[i].rendered && opt.reachedEnd)
              controls[i] = {
                ...opt,
                observedAt: opt.observedAt || last.observedAt,
              };
          }
        }
        if (
          fs.existsSync(prev) &&
          read(prev).controls.filter((v) => v.rendered).length >
            controls.filter((v) => v.rendered).length
        ) {
          console.log("retained", x.route);
          continue;
        }
        await atomic(
          dir,
          hash(display(u)) + ".json",
          JSON.stringify(audit, null, 2),
        );
        if (
          process.argv.includes("--left") &&
          gaps(x).length &&
          !(await p.locator(panel).count())
        ) {
          await visitTabs(p, s, allowed, x, issues, root);
        }
        console.log(
          queue.length,
          x.route,
          controls.map((r) => r.status + ":" + (r.rendered || 0)).join(" "),
        );
      } catch (e) {
        console.log(
          "failed",
          x.route,
          e.code ||
            (["changed", "destination"].includes(e.message)
              ? e.message
              : e.name),
          e.stack?.match(/follow-options[.]mjs:\d+/)?.[0],
        );
        if (issues.has("auth") || p.url().includes("/auth/")) stop = true;
      }
    }
  }
  await Promise.all(
    [
      run.page,
      await run.ctx.newPage(),
      await run.ctx.newPage(),
      await run.ctx.newPage(),
    ].map(worker),
  );
  if (stop) process.exitCode = 3;
}
