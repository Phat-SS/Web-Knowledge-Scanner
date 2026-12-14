import { atomic } from "../dist/files.js";
import { explore } from "./inspect-openings.mjs";
import fs from "node:fs";
import { loadConfig, hash } from "../dist/config.js";
import { openBrowser } from "../dist/browser.js";
import { visitProtected, checkPage } from "../dist/auth.js";
import { inspect } from "./inspect-controls.mjs";
import { ready } from "../dist/capture.js";
import { routeUrl, publicRoute } from "../dist/policy.js";
import { allowCrmRead, apiOrigin } from "./crm-api.mjs";
async function main() {
  const s = await loadConfig("config/scanner.local.yaml"),
    c = s.config;
  const origin = "https://crm.siliconstack.com.au";
  if (
    c.application.environment !== "CRM-Dev" ||
    c.application.role !== "super-admin" ||
    c.application.accountAlias !== "adelaide-mini-garage-pilot" ||
    new URL(c.auth.checkUrl).origin !== origin
  )
    throw Error("scope");
  const base = "knowledge/siliconstack-dev-adelaide",
    checkpoint = JSON.parse(
      fs.readFileSync(base + "/kb/.state/checkpoint.json"),
    );
  const dir = base + "/super-admin/read-audit";
  fs.mkdirSync(dir, { recursive: true });
  const keys = Object.keys(checkpoint.done).sort(
    (a, b) =>
      Number(checkpoint.done[b].status === "partial") -
      Number(checkpoint.done[a].status === "partial"),
  );
  // Reuse the observed Settings variant for the same representative record.
  const groups = JSON.parse(
    fs.readFileSync(base + "/published/atlas/page-groups.json"),
  );
  if (
    groups.pages.some(
      (p) =>
        p.route === "/automations/touchpoints/{id}" &&
        p.variants.some((v) => v.query === "tab=Settings"),
    )
  ) {
    for (const k of [...keys])
      if (/^\/automations\/touchpoints\/\d+$/.test(k))
        keys.push(k + "?tab=Settings");
  }
  const allowed = new Set();
  for (const k of keys) {
    if (k === "/404" || !/^\/[a-z0-9/-]+(?:\?[\w=&-]+)?$/.test(k)) continue;
    const pathname = k.split("?")[0];
    if (pathname.startsWith("/reports/"))
      c.application.allowedPathPrefixes.push(pathname);
    if (/\/\d+(?=\/|$)/.test(pathname))
      c.application.routeTemplates.push(
        pathname.replace(/\/\d+(?=\/|$)/g, "/:recordId"),
      );
    const u = routeUrl(c, origin + k);
    if (u) allowed.add(u);
  }
  c.browser.timeoutMs = 25000;
  c.browser.headless = true;
  c.browser.networkMode = "native";
  c.auth.loginMarker = {
    strategy: "css",
    value: 'form:has(input[type=password]) button:text-is("Login")',
  };
  const seen = new WeakMap(),
    bindings = new Map();
  // Only numeric segments are records. Static siblings such as /create must stay literal.
  const display = (u) =>
    /\/\d+(?=\/|$)/.test(new URL(u).pathname) ? publicRoute(c, u) : u;
  if (new Set([...allowed].map(display)).size !== allowed.size)
    throw Error("route collision");
  const file = (u) => dir + "/" + hash(display(u)) + ".json";
  if (process.argv.includes("--login")) {
    const { crmLogin } = await import("./crm-login.mjs");
    const result = await crmLogin(
      await loadConfig("config/scanner.local.yaml"),
      "auto",
    );
    if (result.status !== "verified") throw Error("AUTH_REQUIRED");
  }
  const dependencies = process.argv.includes("--dependencies");
  if (dependencies || process.argv.includes("--record-options"))
    s.blockServiceWorkers = true;
  const run = await openBrowser(s, "reuse");
  try {
    // Cache only same-origin application scripts and styles in memory for this browser run.
    const cache = new Map();
    run.ctx.on("response", async (res) => {
      const u = new URL(res.url());
      if (
        u.origin !== origin ||
        u.search ||
        !/[.](js|css)$/.test(u.pathname) ||
        res.status() !== 200 ||
        cache.has(u.href) ||
        cache.size > 450
      )
        return;
      if (!["stylesheet", "script"].includes(res.request().resourceType()))
        return;
      try {
        cache.set(u.href, {
          contentType: res.headers()["content-type"],
          body: await res.body(),
        });
      } catch {}
    });
    await run.ctx.routeWebSocket("**/*", (ws) => ws.close());
    await run.ctx.route("**/*", async (r) => {
      const q = r.request(),
        u = new URL(q.url()),
        method = q.method();
      const ok = q.isNavigationRequest()
        ? method === "GET" &&
          (allowed.has(routeUrl(c, q.url())) || bindings.has(q.url()))
        : (["GET", "HEAD", "OPTIONS"].includes(method) &&
            [...c.security.allowedAssetOrigins, apiOrigin].includes(
              u.origin,
            )) ||
          allowCrmRead(u, method);
      if (!ok) {
        try {
          seen.get(q.frame().page())?.add("request_blocked");
        } catch {}
        return r.abort();
      }
      if (
        cache.has(u.href) &&
        method === "GET" &&
        ["stylesheet", "script"].includes(q.resourceType())
      )
        return r.fulfill(cache.get(u.href));
      return r.continue();
    });
    await visitProtected(run.page, s, c.auth.checkUrl);
    console.log("verified", allowed.size);
    if (dependencies) {
      const { scanDependencies } = await import("./scan-dependencies.mjs");
      await scanDependencies({ run, s, base, allowed, display, file, seen });
      return;
    }
    if (process.argv.includes("--records")) {
      const { records } = await import("./bind-records.mjs");
      await records({ run, s, base, checkpoint, bindings, seen });
      return;
    }
    if (process.argv.includes("--options")) {
      const { follow } = await import("./follow-options.mjs");
      await follow({ run, s, base, allowed, display, file, seen });
      return;
    }
    if (
      process.argv.includes("--tabs") &&
      !process.argv.includes("--recover")
    ) {
      // Classify destinations without persisting a URL that failed the policy.
      const diagnostics = [];
      for (const path of [
        "/reports/report-detail",
        "/reports/global-reports/outstanding-cases",
        "/call-centre/notifications/batches",
      ]) {
        const u = origin + path;
        if (
          !allowed.has(u) ||
          (fs.existsSync(file(u)) &&
            JSON.parse(fs.readFileSync(file(u))).state.elements.length)
        )
          continue;
        const p = await run.ctx.newPage();
        const issues = new Set();
        seen.set(p, issues);
        try {
          await visitProtected(p, s, u);
          await ready(p, c);
          await checkPage(p, s);
          if (routeUrl(c, p.url()) !== u) throw Error("redirect");
          const signals = await p.evaluate(() => ({
            empty: !!document.querySelector(
              "main .ant-empty,.ant-layout-content .ant-empty",
            ),
            result: !!document.querySelector(
              "main .ant-result,.ant-layout-content .ant-result",
            ),
            main: !!document.querySelector(
              "main,.ant-layout-content,[role=main]",
            ),
            iframe: !!document.querySelector("iframe"),
            table: !!document.querySelector("table"),
          }));
          if (signals.table && !fs.existsSync(file(u))) {
            const x = await inspect(p);
            await checkPage(p, s);
            if (routeUrl(c, p.url()) !== u) throw Error("changed");
            if (x.state.elements.some((e) => e.tag === "table")) {
              x.state.coverage = "partial";
              await atomic(
                dir,
                hash(display(u)) + ".json",
                JSON.stringify(
                  {
                    schema: "wks-read-audit/1",
                    route: path,
                    resolved: path,
                    openings: [],
                    issues: [...issues, ...x.issues, "diagnostic_only"],
                    state: x.state,
                  },
                  null,
                  2,
                ),
              );
            }
          }
          diagnostics.push({
            route: path,
            observedAt: new Date().toISOString(),
            signals,
          });
        } catch {
          const target = new URL(p.url());
          diagnostics.push({
            route: path,
            observedAt: new Date().toISOString(),
            outcome:
              target.origin === origin && target.pathname === "/404"
                ? "not_found"
                : target.href === u
                  ? "not_ready"
                  : target.origin === origin && target.pathname === path
                    ? "query_changed"
                    : "unverified_redirect",
          });
        } finally {
          await p.close();
        }
      }
      if (diagnostics.length)
        await atomic(
          base + "/super-admin",
          "automation-diagnostics.json",
          JSON.stringify(diagnostics, null, 2),
        );
    }
    const tabPass = process.argv.includes("--tabs");
    function remaining(snapshot) {
      return snapshot.state.elements.filter(
        (e) =>
          e.role === "tab" &&
          e.selected === "false" &&
          !e.disabled &&
          e.locator &&
          !snapshot.openings.some((o) => o.trigger.id === e.locator.id),
      );
    }
    const recheck = process.argv.includes("--recheck");
    const diagnostics = recheck
      ? JSON.parse(
          fs.readFileSync(base + "/super-admin/automation-diagnostics.json"),
        )
      : [];
    const queue = [...allowed].filter((u) => {
      if (recheck)
        return (
          diagnostics.some(
            (d) =>
              d.signals &&
              origin + d.route === u &&
              (!process.argv.includes("--tables") || d.signals.table),
          ) &&
          (!fs.existsSync(file(u)) ||
            JSON.parse(fs.readFileSync(file(u))).issues.includes("no_content"))
        );
      if (tabPass) {
        if (process.argv.includes("--diagnose")) return false;
        if (!fs.existsSync(file(u))) return false;
        const snapshot = JSON.parse(fs.readFileSync(file(u)));
        if (snapshot.issues.includes("http_401")) return true;
        if (process.argv.includes("--refresh-auth-gaps")) return false;
        return (
          snapshot.openings.length < c.discovery.maxStatesPerPage - 1 &&
          remaining(snapshot).length > 0
        );
      }
      if (!fs.existsSync(file(u))) return true;
      const prev = JSON.parse(fs.readFileSync(file(u)));
      if (!prev.openings || prev.issues.includes("no_content")) return true;
      if (
        !prev.schema &&
        display(u) !== u &&
        [...allowed].some((v) => u !== v && publicRoute(c, v) === display(u))
      )
        return true;
      return (
        process.argv.includes("--retry") &&
        (prev.issues.includes("readiness_timeout") ||
          prev.issues.includes("transition_unconfirmed") ||
          prev.route === "/lead-management/create-by-vn" ||
          prev.route === "/reports/opt-out/add")
      );
    });
    let stop = false;
    console.log("queued", queue.length);
    async function worker(p) {
      p.on("dialog", (d) => d.dismiss());
      p.on("response", (r) => {
        if (
          r.status() >= 400 &&
          ["xhr", "fetch"].includes(r.request().resourceType())
        )
          seen.get(p)?.add("http_" + r.status());
      });
      while (queue.length && !stop) {
        const u = queue.shift(),
          issues = new Set();
        seen.set(p, issues);
        const route = display(u).slice(origin.length);
        try {
          await visitProtected(p, s, u);
          if (tabPass && u === origin + "/dashboard") {
            const expected = JSON.parse(fs.readFileSync(file(u))).resolved;
            if (allowed.has(origin + expected))
              await p.waitForURL(origin + expected, { timeout: 5000 });
          }
          const dest = routeUrl(c, p.url());
          if (!allowed.has(dest)) throw Error("destination");
          await ready(p, {
            ...c,
            browser: { ...c.browser, timeoutMs: 10500 },
          }).catch(() => issues.add("readiness_timeout"));
          await checkPage(p, s);
          await p
            .locator(
              "main :is(button,input,table,a,[role=tab]):visible, .ant-layout-content :is(button,input,table,a,[role=tab]):visible, .ant-modal:visible",
            )
            .evaluateAll((nodes) => nodes.length)
            .then(async (n) => {
              if (!n)
                await p
                  .waitForFunction(
                    () =>
                      [
                        ...document.querySelectorAll(
                          "main,.ant-layout-content,[role=main]",
                        ),
                      ].some((root) =>
                        [
                          ...root.querySelectorAll(
                            "button,input,table,a,[role=tab]",
                          ),
                        ].some((el) => el.getClientRects().length),
                      ),
                    undefined,
                    { timeout: 5000 },
                  )
                  .catch(() => issues.add("main_not_ready"));
            });
          const x = await inspect(p);
          if (!x.state.elements.length) {
            x.state.landmarks = await p.evaluate(() => {
              const root = document.querySelector(
                "main,.ant-layout-content,[role=main]",
              );
              if (!root) return {};
              const count = (selector) =>
                [...root.querySelectorAll(selector)].filter(
                  (e) => e.getClientRects().length,
                ).length;
              return {
                headings: count("h1,h2,h3,h4,h5,h6"),
                alerts: count("[role=alert]"),
                loading: count(".ant-spin-spinning,[aria-busy=true]"),
                cards: count(".ant-card"),
                lists: count("ul,ol,[role=list]"),
                textPresent: Boolean(root.innerText.trim()),
                graphics: count("canvas,svg"),
              };
            });
          }
          await checkPage(p, s);
          if (dest !== routeUrl(c, p.url())) throw Error("changed");
          if (dest !== u) issues.add("redirect");
          for (const i of x.issues) issues.add(i);
          x.state.coverage = "partial";
          if (tabPass) {
            const prev = JSON.parse(fs.readFileSync(file(u)));
            if (prev.resolved !== display(dest).slice(origin.length))
              throw Error("changed");
            if (prev.issues.includes("http_401")) {
              prev.openings = prev.openings.filter((o) => !o.from);
              prev.issues = prev.issues.filter((i) => i !== "http_401");
            }
            const initial = prev.openings.length;
            let current = x;
            for (const wanted of remaining(prev)) {
              if (prev.openings.length >= c.discovery.maxStatesPerPage - 1)
                break;
              const target = current.state.elements.find(
                (e) =>
                  e.role === "tab" &&
                  e.locator?.id === wanted.locator.id &&
                  e.name === wanted.name &&
                  e.selected === "false",
              );
              if (!target) continue;
              const [opened] = await explore(p, s, allowed, [target], issues);
              if (!opened || opened.kind !== "tab") break;
              if (
                !opened.state.elements.some(
                  (e) =>
                    e.role === "tab" &&
                    e.selected === "true" &&
                    e.name === wanted.name,
                )
              ) {
                issues.add("transition_unconfirmed");
                break;
              }
              opened.from = current === x ? prev.resolved : current.resolved;
              prev.openings.push(opened);
              current = opened;
            }
            await checkPage(p, s);
            if (issues.has("http_401")) throw Error("session");
            prev.issues = [...new Set([...prev.issues, ...issues])];
            await atomic(
              dir,
              hash(display(u)) + ".json",
              JSON.stringify(prev, null, 2),
            );
            console.log("tabs", route, prev.openings.length - initial);
            continue;
          }
          const openings = await explore(
            p,
            s,
            allowed,
            x.state.elements,
            issues,
          );
          if (fs.existsSync(file(u))) {
            const prev = JSON.parse(fs.readFileSync(file(u)));
            const collision =
              !prev.schema &&
              display(u) !== u &&
              [...allowed].some(
                (v) => v !== u && publicRoute(c, v) === display(u),
              );
            const score = (state) =>
              state.elements.filter((e) => e.locator).length;
            if (
              !collision &&
              prev.state.elements.length &&
              (!x.state.elements.length ||
                score(prev.state) > score(x.state) ||
                (prev.openings?.length > openings.length &&
                  score(prev.state) === score(x.state)))
            ) {
              console.log("retained", route);
              continue;
            }
          }
          await checkPage(p, s);
          await atomic(
            dir,
            hash(display(u)) + ".json",
            JSON.stringify(
              {
                schema: "wks-read-audit/1",
                route,
                openings,
                resolved: display(dest).slice(origin.length),
                issues: [...issues],
                state: x.state,
              },
              null,
              2,
            ),
          );
          console.log(
            queue.length,
            route,
            x.state.elements.length,
            [...issues].join(","),
          );
        } catch (e) {
          console.log(
            "failed",
            route,
            e.code || e.name,
            p.url().includes("/auth/")
              ? "login"
              : routeUrl(c, p.url()) === u
                ? "same"
                : "redirect",
          );
          if (e.code === "AUTH_REQUIRED") {
            // Re-check the approved landing page before taking another job.
            try {
              await visitProtected(p, s, c.auth.checkUrl);
            } catch {
              stop = true;
              process.exitCode = 3;
            }
          }
        }
      }
    }
    if (recheck) await worker(await run.ctx.newPage());
    else
      await Promise.all(
        [
          run.page,
          await run.ctx.newPage(),
          await run.ctx.newPage(),
          await run.ctx.newPage(),
        ].map(worker),
      );
  } finally {
    await run.close();
  }
}
await main();
