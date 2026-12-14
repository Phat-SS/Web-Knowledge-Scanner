import fs from "node:fs";
import { atomic } from "../dist/files.js";
import { verify, ready } from "../dist/capture.js";
import { visitProtected, checkPage } from "../dist/auth.js";
import { routeUrl } from "../dist/policy.js";
import { sweep } from "./follow-options.mjs";
const read = (f) => JSON.parse(fs.readFileSync(f));
const overlay = ".ant-modal:visible,.ant-drawer-content:visible";
export async function scanDependencies({
  run,
  s,
  base,
  allowed,
  display,
  file,
  seen,
}) {
  const root = base + "/super-admin",
    mode = [
      "system-focus",
      "system-stable",
      "system",
      "system-close",
      "system-retry",
      "system-parents",
      "overlays",
      "parents",
      "catalogue",
      "recheck",
      "variants",
      "reverse",
      "alternate",
      "country",
      "vehicle",
    ].find((m) => process.argv.includes("--" + m));
  if (!mode) throw Error("mode");
  const dir = root + "/dependencies/" + mode;
  fs.mkdirSync(dir, { recursive: true });
  const queue = read(
    root +
      (mode.startsWith("system")
        ? "/system-plan.json"
        : "/dependency-plan.json"),
  ).filter((r) =>
    mode.startsWith("system")
      ? r.gaps.includes("options_partial") &&
        (mode === "system" ||
          (mode === "system-close" &&
            (r.covered ||
              r.route.endsWith("organisation-management/create"))) ||
          (mode === "system-parents" &&
            read(root + "/" + r.optionsFile).controls.some((c) =>
              ["empty", "disabled"].includes(c.status),
            )) ||
          (mode === "system-retry" &&
            read(root + "/system-retry.json").includes(r.route)))
      : mode === "vehicle"
        ? r.route === "/lead-management/create-by-vn"
        : mode === "country"
          ? /setup-wizard|satisfaction-service-link|benefits\/create/.test(
              r.route,
            )
          : mode === "alternate"
            ? /automation-monitoring$|setup-wizard|create-by-vn$|satisfaction-service-link|touchpoints|sss-alert|wep-email|benefits\/create|templates\/(email|whats-app)/.test(
                r.route,
              )
            : mode === "reverse"
              ? /global-assets\/upload$|setup-wizard|opt-out\/add$|create-by-vn$/.test(
                  r.route,
                )
              : mode === "recheck"
                ? /automation-monitoring$|organisation-management\/create$|global-assets\/upload$|variable-management\/create$|dealers-amenities\/create$|organisation-template-assets\/upload$/.test(
                    r.route,
                  )
                : mode === "overlays"
                  ? r.limitations.includes("behind_overlay")
                  : mode === "variants" &&
                      r.route.endsWith("automation-monitoring")
                    ? true
                    : ["parents", "variants"].includes(mode)
                      ? r.limitations.some((l) =>
                          ["empty", "disabled"].includes(l),
                        )
                      : true,
  );
  if (mode === "system-stable") {
    const retry = read(root + "/system-retry.json");
    for (const row of read(root + "/system-plan.json").filter(
      (r) => r.optionsFile,
    )) {
      for (const stage of ["system-retry", "system-close", "system-parents"]) {
        const path =
          root +
          "/dependencies/" +
          stage +
          "/" +
          row.optionsFile.split("/").pop();
        if (!fs.existsSync(path)) continue;
        const old = read(path);
        if (
          stage === "system-retry"
            ? retry.includes(row.route)
            : (old.controls || old.steps).some((o) => o.duplicate)
        )
          queue.push({ ...row, stage });
      }
    }
  }
  if (mode === "system-focus") {
    const row = read(root + "/system-plan.json").find(
      (r) => r.route === "/settings/global-settings/global-assets/upload",
    );
    queue.push(
      { ...row, stage: "system", folder: "focus-form" },
      { ...row, stage: "system-close", folder: "focus-close" },
    );
  }
  const request = mode;
  let stop = false;
  async function worker(p) {
    let issues;
    p.on("dialog", (d) => d.dismiss());
    p.on("response", (r) => {
      if (r.status() === 401) {
        issues?.add("auth");
        stop = true;
      }
    });
    while (!stop && queue.length) {
      const row = queue.shift(),
        mode = row.stage || request,
        dir =
          root +
          "/dependencies/" +
          (row.folder || (row.stage ? "stable-" + mode.slice(7) : mode)),
        name = row.optionsFile.split("/").pop(),
        u = [...allowed].find((a) => file(a) === root + "/read-audit/" + name);
      if (!u) throw Error("scope");
      fs.mkdirSync(dir, { recursive: true });
      if (fs.existsSync(dir + "/" + name)) continue;
      const x = read(file(u)),
        prev = read(root + "/" + row.optionsFile);
      issues = new Set();
      seen.set(p, issues);
      const result = {
        route: row.route,
        observedAt: new Date().toISOString(),
        source: x.resolved,
      };
      const current = () => routeUrl(s.config, p.url());
      let dest;
      const gate = async () => {
        await checkPage(p, s);
        if (stop || !allowed.has(dest) || dest !== current())
          throw Error("scope");
      };
      const settle = async () => {
        await ready(p, {
          ...s.config,
          browser: { ...s.config.browser, timeoutMs: 5500 },
        }).catch(() => issues.add("timeout"));
        await p.waitForTimeout(650);
      };
      let phase = "navigate";
      try {
        await visitProtected(p, s, u);
        await settle();
        dest = current();
        await gate();
        if (display(dest) !== new URL(x.resolved, u).href)
          throw Error("destination");
        if (
          mode === "system-close" ||
          mode === "overlays" ||
          (mode === "recheck" && !row.route.endsWith("automation-monitoring"))
        ) {
          await p.waitForTimeout(2000);
          phase = "close";
          const value =
              "button.ant-modal-close:visible,button.ant-drawer-close:visible",
            l = p.locator(value);
          if ((await l.count()) !== 1) throw Error("count");
          const h = await l.elementHandle(),
            v = await verify(p, { strategy: "css", value }, h);
          if (
            !v.identityMatch ||
            v.count !== 1 ||
            !(await h.evaluate(
              (n) =>
                !n.disabled &&
                (!n.form || n.type === "button") &&
                !!n.closest(".ant-drawer,.ant-modal"),
            ))
          )
            throw Error("identity");
          await gate();
          await h.click({ timeout: 3500 });
          await h.dispose();
          phase = "dismiss";
          await p.locator(overlay).waitFor({ state: "hidden", timeout: 5000 });
          await settle();
          const expected = new URL(x.resolved, u).href.replace(
            /\/(create|add|upload|model|new-list)$/,
            "",
          );
          if (current() !== dest && current() !== expected)
            throw Error("parent");
          dest = current();
          await gate();
          result.close = v;
          result.destination = display(dest).slice(new URL(u).origin.length);
        }
        phase = "observe";
        if (
          mode === "alternate" &&
          row.route.endsWith("automation-monitoring")
        ) {
          await p.waitForFunction(
            () =>
              [
                ...document.querySelectorAll(
                  ".ant-pagination .ant-select-selector",
                ),
              ].filter((n) => n.getClientRects().length).length === 3,
            undefined,
            { timeout: 15000 },
          );
          result.controls = await sweep(p, s, dest, x, gate);
        } else if (
          mode === "variants" &&
          row.route.endsWith("automation-monitoring")
        ) {
          await p.waitForFunction(
            () =>
              document.querySelectorAll(".ant-pagination .ant-select-selector")
                .length === 3,
            undefined,
            { timeout: 12000 },
          );
          result.controls = await sweep(p, s, dest, x, gate);
        } else if (
          [
            "parents",
            "variants",
            "alternate",
            "country",
            "vehicle",
            "system-parents",
          ].includes(mode)
        )
          await (
            await import("./parent-fields.mjs")
          ).probe({ p, prev, row, gate, result, settle });
        else {
          if (mode === "recheck" || mode === "system-close") {
            await p.waitForTimeout(3500);
            const old = prev.controls.filter(
              (c) => c.status === "behind_overlay" && c.trigger,
            );
            if (old.length)
              x.state.elements = old.map((c) => ({
                kind: "dropdown",
                field: c.field,
                overlay: false,
                locator: c.trigger,
              }));
            result.inventory = await p
              .locator(".ant-select")
              .evaluateAll((es) =>
                es.map((e) => ({
                  visible: !!e.getClientRects().length,
                  disabled: e.classList.contains("ant-select-disabled"),
                  pageSize: !!e.closest(".ant-pagination"),
                  inTable: !!e.closest("tbody"),
                  inFilter: !!e.closest(".ant-popover,.ant-dropdown"),
                })),
              );
          }
          if (
            mode === "system-retry" &&
            row.route.endsWith("/variable-management")
          )
            x.state.elements = prev.controls.map((c) => ({
              kind: "dropdown",
              field: c.field,
              overlay: c.overlay,
              locator: c.trigger,
            }));
          result.controls = await sweep(p, s, dest, x, gate);
        }
        await gate();
        result.issues = [...issues];
        await atomic(dir, name, JSON.stringify(result, null, 2));
        console.log(
          "observed",
          row.route,
          result.controls?.length ?? result.steps?.length,
        );
      } catch {
        console.log("failed", row.route, phase, [...issues].join(","));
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
}
