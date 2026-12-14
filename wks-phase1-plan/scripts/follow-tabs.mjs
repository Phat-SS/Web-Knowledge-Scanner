import { explore } from "./inspect-openings.mjs";
import { inspectNode } from "../dist/extract.js";
import { atomic } from "../dist/files.js";
import { hash } from "../dist/config.js";
import { verify } from "../dist/capture.js";
import { checkPage } from "../dist/auth.js";
import { routeUrl } from "../dist/policy.js";
export function gaps(x) {
  return x.state.elements.filter(
    (e) =>
      e.role === "tab" &&
      e.selected === "false" &&
      !e.disabled &&
      !x.openings.some((o) => e.locator && o.trigger.id === e.locator.id),
  );
}
export async function visitTabs(p, s, allowed, x, issues, root) {
  if (x.route === "/reports/global-reports/outstanding-cases") {
    s = { ...s, config: structuredClone(s.config) };
    s.config.application.semanticQueryKeys.push("tabKey");
  }
  const missing = gaps(x);
  if (!missing.length) return;
  let from = x.resolved;
  for (const e of missing.slice(0, 5)) {
    await checkPage(p, s);
    if (!routeUrl(s.config, p.url())) break;
    const candidates = await p.locator("[role=tab]:visible").elementHandles();
    let trigger;
    try {
      const targets = [];
      for (const h of candidates) {
        const observed = await h.evaluate(inspectNode);
        if ((observed.name || observed.ariaName) !== e.name) continue;
        if (
          await h.evaluate(
            (el, name) =>
              el.getAttribute("aria-selected") === "false" &&
              !el.closest("[aria-disabled=true],tbody"),
            e.name,
          )
        )
          targets.push(h);
      }
      if (targets.length !== 1) {
        console.log("tab candidates", x.route, targets.length);
        continue;
      }
      const [handle] = targets;
      const selectors = [];
      const observed = await handle.evaluate(inspectNode);
      if (e.locator) {
        const { id, count, status, identityMatch, ...sel } = e.locator;
        selectors.push(sel);
      }
      selectors.push(
        { strategy: "role", role: "tab", name: e.name, exact: true },
        {
          strategy: "css",
          value: "[role=tab]:text-is(" + JSON.stringify(e.name) + "):visible",
        },
      );
      for (const value of observed.structuralSelectors.filter((v) =>
        /^[a-zA-Z0-9 .#>_-]+:has\(> \.anticon-[a-z-]+\)$/.test(v),
      ))
        selectors.push({ strategy: "css", value });
      if (e.name === "List")
        selectors.push({
          strategy: "css",
          value:
            '[role=tab]:has-text("List"):not(:has-text("Task List")):visible',
        });
      for (const sel of selectors) {
        const v = await verify(p, sel, handle);
        if (v.identityMatch) {
          trigger = v;
          break;
        }
      }
    } finally {
      await Promise.all(candidates.map((h) => h.dispose().catch(() => {})));
    }
    if (!trigger) {
      console.log("tab unresolved", x.route);
      continue;
    }
    const [next] = await explore(
      p,
      s,
      allowed,
      [{ ...e, locator: trigger }],
      issues,
    );
    if (
      !next ||
      !next.state.elements.some(
        (item) =>
          item.role === "tab" &&
          item.name === e.name &&
          item.selected === "true",
      )
    ) {
      console.log("tab state unconfirmed", x.route, !!next);
      break;
    }
    await checkPage(p, s);
    if (issues.has("auth")) break;
    e.locator = trigger;
    next.from = from;
    from = next.resolved;
    x.openings.push(next);
    x.issues = [...new Set([...x.issues, ...issues])];
    await atomic(
      root + "/read-audit",
      hash(new URL(x.route, s.config.auth.checkUrl).href) + ".json",
      JSON.stringify(x, null, 2),
    );
    console.log("verified-tab", x.route, e.name);
  }
}
