import fs from "node:fs";
import { checkAuthMarkers, visitProtected, checkPage } from "../dist/auth.js";
import { locate } from "../dist/locate.js";
import { ready } from "../dist/capture.js";
import { atomic } from "../dist/files.js";
import { hash } from "../dist/config.js";
import { routeUrl } from "../dist/policy.js";
import { inspect } from "./inspect-controls.mjs";

const origin = "https://crm.siliconstack.com.au";
const customer = "/customers/customer-list/",
  rep = "/call-centre/crc-rep/";
const views = ["details", "overview", "vehicles", "history", "change-log"];
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const users = [
  "/settings/organisation-settings/user-management/",
  "/settings/global-settings/add-remove-user/",
];
const settings = "/settings/organisation-settings/type-of-customer";
// An exact URL from checkpoint or a rendered CRM link is kept only in memory.
// Validate each parameter, then check the non-sensitive route against local policy.
export function template(c, url) {
  const u = new URL(url);
  if (
    u.origin !== origin ||
    u.username ||
    u.password ||
    u.search ||
    u.hash ||
    url !== u.href
  )
    return;
  const path = u.pathname;
  const [key, tab, ...extra] = path.slice(customer.length).split("/");
  let pattern;
  if (
    path.startsWith(customer) &&
    /^\d{1,12}$/.test(key) &&
    views.includes(tab) &&
    !extra.length
  )
    pattern = customer + "{id}/" + tab;
  for (const root of users)
    if (path.startsWith(root) && uuid.test(path.slice(root.length)))
      pattern = root + "{id}";
  if (
    path.startsWith(rep) &&
    /^[a-z0-9._+-]{1,64}(?:@|%40)[a-z0-9.-]+\.[a-z]{2,15}$/i.test(
      path.slice(rep.length),
    )
  )
    pattern = rep + "{rep}";
  if (path === settings) pattern = "/settings/organisation-settings/{route}";
  if (
    pattern &&
    routeUrl(
      c,
      origin +
        (path === settings
          ? settings
          : pattern.replace(/\{(?:rep|id)\}/, "record")),
    )
  )
    return pattern;
}
// The CRM may canonicalise @ and add a semantic tab during SPA navigation.
export function sameRecord(c, source, target) {
  if (source === target) return !!template(c, source);
  const actual = new URL(target),
    original = new URL(source);
  if (
    !original.pathname.startsWith(rep) ||
    actual.origin !== origin ||
    actual.hash ||
    actual.username ||
    actual.password
  )
    return false;
  if (
    actual.pathname.replace(/%40/i, "@") !==
    original.pathname.replace(/%40/i, "@")
  )
    return false;
  // The application sets CreatedAt after the exact representative link opens.
  // Accept only its date filter on that same record. Never persist the value.
  if (actual.searchParams.size === 1 && actual.searchParams.has("CreatedAt")) {
    const raw = actual.searchParams.get("CreatedAt");
    if (raw.length > 120 || /%(?!3A|2C|7C)/i.test(raw)) return false;
    const range = decodeURIComponent(raw).split(/[,|]/);
    return (
      !!template(c, source) &&
      range.length === 2 &&
      range.every(
        (v) =>
          /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(v) &&
          Number.isFinite(Date.parse(v)),
      ) &&
      Date.parse(range[0]) <= Date.parse(range[1])
    );
  }
  if (
    [...actual.searchParams].some(
      ([key, value]) =>
        !c.application.semanticQueryKeys.includes(key) ||
        !/^[a-zA-Z0-9_-]{1,35}$/.test(value),
    ) ||
    actual.searchParams.size > 1
  )
    return false;
  return (
    !!template(c, source) &&
    !!routeUrl(c, origin + rep + "record" + actual.search)
  );
}
function restrict(e) {
  if (e.rowScoped) return e;
  const trusted =
    /^(?:overview|details|vehicles|history|change log|customer details|contact details|customer information|customer history|customer overview|vehicle details|vehicle history|add vehicle|edit|add|save|cancel|close|back|next|previous|search|filter|filters|active|inactive|delete|remove|settings|permissions|roles|general|activities|notes|email|phone|first name|last name|mobile|address|date of birth|gender|organisation|user name|username|role|status|password|user details|type of customer|name|view|reset|apply|clear|country|state|city|suburb|postcode|select|select all|select a date|expand|collapse)$/i;
  const sanitize = (v) => (v && trusted.test(v) ? v : "");
  const out = {
    ...e,
    name: sanitize(e.name),
    field: sanitize(e.field),
    placeholder: sanitize(e.placeholder),
  };
  if (e.columns)
    out.columns = e.columns.map((col) => ({
      ...col,
      name: sanitize(col.name),
    }));
  const loc = e.locator;
  if (loc) {
    const ok =
      loc.strategy === "css"
        ? /^[a-zA-Z:.\[\] >="()_-]+$/.test(loc.value) &&
          !/(?:title|text-|href|aria-label|data-testid)/.test(loc.value)
        : trusted.test(loc.name || loc.value);
    if (!ok) delete out.locator;
  }
  return out;
}
export async function records({ run, s, base, checkpoint, bindings, seen }) {
  const c = s.config,
    root = base + "/super-admin/bindings",
    p = run.page;
  const add = (url, source) => {
    const pattern = template(c, url);
    if (pattern && !bindings.has(url)) bindings.set(url, { pattern, source });
  };
  const extra = process.argv.includes("--record-options");
  const states = process.argv.includes("--record-states");
  const settled = states && process.argv.includes("--settled-view");
  const fragments = states && process.argv.includes("--fragments");
  const viewsPass =
    states && (fragments || process.argv.includes("--record-view"));
  const retry = states && (viewsPass || process.argv.includes("--tab-retry"));
  const snapshots =
    root +
    (process.argv.includes("--scope-tab") && settled
      ? "/../dependencies/system-scope"
      : settled
        ? process.argv.includes("--filtered-tab")
          ? "/../dependencies/system-filtered"
          : "/../dependencies/system-settled"
        : fragments
          ? "/../dependencies/system-fragments"
          : viewsPass
            ? "/../dependencies/system-views"
            : retry
              ? "/../dependencies/system-tabs"
              : states
                ? "/../dependencies/system-records"
                : "/../dependencies/records");
  if (extra) fs.mkdirSync(snapshots, { recursive: true });
  const existing = (pattern) => {
    const filename = hash(pattern) + ".json";
    if (!extra) return fs.existsSync(root + "/" + filename);
    if (settled && pattern !== users[1] + "{id}") return true;
    if (
      fragments &&
      fs.existsSync(root + "/../dependencies/system-views/" + filename)
    ) {
      const prior = JSON.parse(
        fs.readFileSync(root + "/../dependencies/system-views/" + filename),
      );
      if (prior.tabs.length && prior.tabs.every((t) => t.status === "selected"))
        return true;
    }
    if (
      fs.existsSync(snapshots + "/" + filename) ||
      !fs.existsSync(root + "/" + filename)
    )
      return true;
    if (
      retry &&
      fs.existsSync(root + "/../dependencies/system-records/" + filename) &&
      JSON.parse(
        fs.readFileSync(root + "/../dependencies/system-records/" + filename),
      ).tabs.every((t) => t.status === "selected")
    )
      return true;
    if (states)
      return !JSON.parse(fs.readFileSync(root + "/../system-plan.json")).some(
        (x) => x.route === pattern && x.gaps.includes("more_states"),
      );
    return !JSON.parse(
      fs.readFileSync(root + "/" + filename),
    ).state.elements.some((e) => e.kind === "dropdown" && !e.disabled);
  };
  const keys = Object.keys(checkpoint.done);
  for (const key of keys) {
    if (!key.startsWith("/")) continue;
    const u = origin + key;
    if (!template(c, u)) continue;
    add(u, "checkpoint");
    if (key.startsWith(customer))
      for (const view of views)
        add(u.replace(/\/details$/, "/" + view), "checkpoint + atlas");
  }
  add(origin + settings, "QA heading + configured route");
  for (const seed of [
    "/call-centre/manage-reps",
    "/call-centre",
    "/settings/global-settings/add-remove-user",
    "/settings/organisation-settings/user-management/users",
  ]) {
    if (
      seed.includes("manage-reps") ||
      (settled && seed.includes("organisation-settings")) ||
      (seed === "/call-centre" && fragments && existing(rep + "{rep}")) ||
      (seed.includes("settings") &&
        users.every((root) => existing(root + "{id}")))
    )
      continue;
    try {
      await visitProtected(p, s, origin + seed);
      await ready(p, {
        ...c,
        browser: { ...c.browser, timeoutMs: 7000 },
      }).catch(() => {});
      await checkPage(p, s);
      if (p.url() !== origin + seed) continue;
      if (fragments && seed.includes("settings"))
        await p.waitForFunction(
          () =>
            [...document.querySelectorAll("a[href]")].some(
              (a) =>
                a.getClientRects().length &&
                /\/(add-remove-user|user-management)\/[a-f0-9-]{36}$/i.test(
                  a.pathname,
                ),
            ),
          undefined,
          { timeout: 12000 },
        );
      const links = await p.locator("a[href]").evaluateAll((as) =>
        as
          .filter((a) => a.getClientRects().length)
          .map((a) => a.href)
          .filter((h) =>
            /\/(crc-rep|add-remove-user|user-management)\//.test(h),
          ),
      );
      for (const href of links) add(href, "live link");
      console.log("observed", seed, links.length);
    } catch {
      console.log("unavailable", seed);
    }
  }
  const done = new Set(),
    attempts = new Map(),
    queue = new Map();
  for (const pair of bindings) {
    const key = pair[1].pattern;
    if (!queue.has(key)) queue.set(key, []);
    queue.get(key).push(pair);
  }
  const tasks = [...queue.values()];
  if (settled && !process.argv.includes("--scope-tab"))
    for (const group of tasks) group.reverse();
  let expired = false;
  async function worker(p) {
    p.on("dialog", (d) => d.dismiss());
    let active;
    p.on("response", (res) => {
      if (
        active &&
        ["xhr", "fetch"].includes(res.request().resourceType()) &&
        [401, 403].includes(res.status())
      )
        active.add("auth");
    });

    fs.mkdirSync(root, { recursive: true });
    while (!expired && tasks.length)
      for (const [url, { pattern, source }] of tasks.shift()) {
        if (
          existing(pattern) ||
          done.has(pattern) ||
          (attempts.get(pattern) || 0) >= 3
        )
          continue;
        attempts.set(pattern, (attempts.get(pattern) || 0) + 1);
        const issues = new Set();
        seen.set(p, issues);
        active = issues;
        const gate = async () => {
          if (
            expired ||
            issues.has("auth") ||
            !sameRecord(c, url, p.url()) ||
            !bindings.has(url)
          )
            throw Error("wrong_destination");
          await checkAuthMarkers(p, c);
        };
        try {
          if (!bindings.has(url) || template(c, url) !== pattern)
            throw Error("policy");
          const response = await p.goto(url, { waitUntil: "domcontentloaded" });
          if (!response?.ok()) throw Error("unavailable");
          await locate(p, c.auth.successMarker).waitFor({ state: "visible" });
          await gate();
          await ready(p, {
            ...c,
            browser: { ...c.browser, timeoutMs: 7000 },
          }).catch(() => issues.add("timeout"));
          await gate();
          const at = p.url();
          if (extra) {
            const { sweep } = await import("./follow-options.mjs");
            const guard = async () => {
              await gate();
              if (issues.has("auth") || p.url() !== at) throw Error("scope");
            };
            const filename = hash(pattern) + ".json",
              saved = JSON.parse(fs.readFileSync(root + "/" + filename));
            const inventory = states
              ? await p
                  .locator(
                    ":is(main,[role=main],.ant-layout-content,.ant-modal,.ant-drawer) .ant-select-selector:visible",
                  )
                  .evaluateAll((items) =>
                    items.map((n) => ({
                      disabled: !!n.closest(".ant-select-disabled"),
                      pageSize: !!n.closest(".ant-pagination"),
                    })),
                  )
              : undefined;
            const controls = await sweep(p, s, url, saved, guard);
            await guard();
            for (const item of controls) {
              if (
                item.trigger &&
                !restrict({ locator: item.trigger }).locator
              ) {
                delete item.trigger;
                item.runtimeOnly = true;
              }
            }
            if (!controls.length && !states) throw Error("empty");
            const oldFile =
              root +
              (fragments
                ? "/../dependencies/system-views/"
                : viewsPass
                  ? "/../dependencies/system-tabs/"
                  : "/../dependencies/system-records/") +
              filename;
            const previous =
              retry && fs.existsSync(oldFile)
                ? JSON.parse(fs.readFileSync(oldFile))
                : undefined;
            const tabs = states
              ? await (
                  await import("./record-tabs.mjs")
                ).inspectRecordTabs({
                  p,
                  c,
                  url,
                  pattern,
                  bindings,
                  issues,
                  guard,
                  restrict,
                  previous,
                })
              : undefined;
            if (issues.has("auth")) throw Error("auth");
            await atomic(
              snapshots,
              filename,
              JSON.stringify(
                {
                  route: pattern,
                  observedAt: new Date().toISOString(),
                  issues: [...issues],
                  controls,
                  tabs,
                  inventory,
                },
                null,
                2,
              ),
            );
            console.log("record options", pattern, controls.length);
            done.add(pattern);
            continue;
          }
          const x = await inspect(p);
          if (p.url() !== at) throw Error("wrong_destination");
          await gate();
          if (!x.state.elements.length || issues.has("auth"))
            throw Error("no_content");
          x.state.elements = x.state.elements.map(restrict);
          x.state.coverage = "partial";
          const out = {
            route: pattern,
            resolved: pattern.includes("{route}")
              ? settings
              : pattern +
                (new URL(p.url()).searchParams.has("CreatedAt")
                  ? "?CreatedAt={dateRange}"
                  : new URL(p.url()).search),
            source,
            issues: [...new Set([...issues, ...x.issues])],
            state: x.state,
            openings: [],
          };
          const text = JSON.stringify(out, null, 2);
          if (
            /@|\d{7}|[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}/i.test(
              text.replace(/"[a-f0-9]{24}"/g, '""'),
            )
          )
            throw Error("private");
          await atomic(root, hash(pattern) + ".json", text);
          done.add(pattern);
          console.log("captured", pattern, x.state.elements.length);
        } catch (e) {
          console.log(
            "failed",
            pattern,
            ["wrong_destination", "no_content", "private"].includes(e.message)
              ? e.message
              : e.code || e.name,
          );
          if (p.url().includes("/auth/") || issues.has("auth")) {
            expired = true;
            break;
          }
          if (states) break;
        }
      }
  }
  const pages = states
    ? [
        p,
        await run.ctx.newPage(),
        await run.ctx.newPage(),
        await run.ctx.newPage(),
      ]
    : [p];
  await Promise.all(pages.map(worker));
  console.log("bindings", done.size);
}
