import { locate } from "../dist/locate.js";
import { inspect } from "./inspect-controls.mjs";
import { ready } from "../dist/capture.js";
import { checkPage } from "../dist/auth.js";
import { routeUrl, publicRoute } from "../dist/policy.js";

// Only observed, unique controls. Never submit, select a value, or edit a record.
export async function explore(p, s, allowed, base, issues) {
  const reportTabs =
    new URL(p.url()).pathname === "/reports/global-reports/outstanding-cases";
  if (reportTabs) {
    s = { ...s, config: structuredClone(s.config) };
    s.config.application.semanticQueryKeys.push("tabKey");
  }
  const c = s.config,
    start = p.url(),
    result = [];
  const gate = async () => {
    await checkPage(p, s);
    const url = routeUrl(c, p.url());
    const next = new URL(p.url());
    const sameTabRoute =
      url &&
      next.pathname === new URL(start).pathname &&
      next.origin === new URL(start).origin &&
      [...next.searchParams.keys()].every(
        (k) =>
          ["view", "tab"].includes(k) ||
          (reportTabs &&
            k === "tabKey" &&
            /^[a-zA-Z0-9_-]{1,36}$/.test(next.searchParams.get(k))),
      );
    if (!allowed.has(url) && !sameTabRoute)
      throw Error("unapproved destination");
    return /\/\d+(?=\/|$)/.test(new URL(url).pathname)
      ? publicRoute(c, url)
      : url;
  };
  const hasOverlay = base.some((e) => e.overlay);
  const usable = base.filter(
    (e) => e.locator && !e.disabled && (!hasOverlay || e.overlay),
  );
  const openings = usable.filter(
    (e) =>
      e.role === "button" &&
      /^(filters?|advanced filters?|add new|create new|new campaign|add user|add template)$/i.test(
        e.name,
      ),
  );
  const tabs = usable.filter(
    (e) =>
      e.role === "tab" &&
      e.selected === "false" &&
      /^[a-zA-Z &-]{2,50}(?: \(\d{1,4}\))?$/.test(e.name),
  );
  const combos = usable.filter((e) => e.kind === "dropdown");
  const targets = [...combos, ...openings, ...tabs];
  for (const e of targets) {
    if (p.url() !== start || result.length >= c.discovery.maxStatesPerPage - 1)
      break;
    const loc = locate(p, e.locator);
    await gate();
    if ((await loc.count()) !== 1 || !(await loc.isVisible())) continue;
    const permitted = await loc.evaluate((el, kind) => {
      if (el.closest("tbody,[role=row],a,button[type=submit],.ant-pagination"))
        return false;
      if (kind === "dropdown")
        return (
          el.matches(".ant-select-selector") &&
          !el.closest(".ant-select-disabled")
        );
      return (
        el.matches("[role=tab],button") &&
        (!el.closest("form") || el.getAttribute("type") === "button")
      );
    }, e.kind);
    if (!permitted) continue;
    try {
      await loc.click({ timeout: 2500 });
      if (e.kind === "dropdown") {
        const options = p.locator(
          ".ant-select-dropdown:visible .ant-select-item-option:visible",
        );
        await p
          .waitForFunction(
            () =>
              [
                ...document.querySelectorAll(
                  ".ant-select-dropdown .ant-select-item-option",
                ),
              ].some((n) => n.getClientRects().length),
            undefined,
            { timeout: 1800 },
          )
          .catch(() => {});
        await gate();
        const info = await options.evaluateAll((nodes) => ({
          rendered: nodes.length,
          disabled: nodes.filter((n) =>
            n.matches(".ant-select-item-option-disabled"),
          ).length,
          labels: nodes
            .map((n) => n.textContent.trim())
            .filter((v) =>
              /^(all|none|yes|no|active|inactive|draft|pending|approved|rejected|open|closed|high|medium|low|enabled|disabled|new|archived|standard|ascending|descending)$/i.test(
                v,
              ),
            ),
        }));
        result.push({
          trigger: e.locator,
          kind: "dropdown",
          ...info,
          exhaustive: false,
        });
        if (!(await p.locator(".ant-select-dropdown:visible").count())) break;
        await p.keyboard.press("Escape");
        await p
          .locator(".ant-select-dropdown:visible")
          .waitFor({ state: "hidden", timeout: 1500 });
        continue;
      }
      await ready(p, {
        ...c,
        browser: { ...c.browser, timeoutMs: 3500 },
      }).catch(() => issues.add("transition_timeout"));
      const url = await gate();
      const x = await inspect(p);
      if ((await gate()) !== url) throw Error("changed");
      result.push({
        trigger: e.locator,
        kind: e.role === "tab" ? "tab" : "open",
        resolved: new URL(url).pathname + new URL(url).search,
        ...x,
      });
    } catch {
      issues.add("transition_unconfirmed");
    }
    break;
  }
  return result;
}
