import { routeUrl } from "../dist/policy.js";
import { verify, ready } from "../dist/capture.js";
import { locate } from "../dist/locate.js";
import { checkAuthMarkers } from "../dist/auth.js";
import { sameRecord, template } from "./bind-records.mjs";
import { inspect } from "./inspect-controls.mjs";
const allowed =
  /^(?:overview|details|history|vehicles|change log|customer details|activity|activity log|activity history|contact history|communications?|appointments?|opportunities|lead history|service history|service|leads?|tasks?|documents?|notes?|marketing|preferences|subscriptions?|consents?|loyalty|profile|account|general|user (?:information|details|profile|settings|permissions|roles)|basic information|personal (?:information|details)|permissions?|role(?:s| management|s and permissions|s & permissions)?|access(?: level| rights)?|dealerships?|organisations?|organisation access|assigned organisations|groups?|settings|security|summary|performance|statistics|reports?|call (?:history|logs?|details|statistics|summary)|calls?|inbound|outbound|outgoing|incoming|all|active|inactive|archived|current(?: vehicles?)?|previous(?: vehicles?)?|past(?: vehicles?)?|owned(?: vehicles?)?|sold(?: vehicles?)?|disposed(?: vehicles?)?|other(?: vehicles?)?|vehicle (?:details|history|ownership)|sales|service bookings|interactions?|timeline|audit log|logs?|changes|subscriptions|channels|transactions|additional information|permissions & roles)$/i;
const scope =
  ":is(main,[role=main],.ant-layout-content,.ant-modal,.ant-drawer) [role=tab]:visible";
async function identify(p, h) {
  const info = await h.evaluate((n) => ({
    label: n.textContent.trim().replace(/\s+/g, " "),
    safe:
      n.getAttribute("aria-disabled") !== "true" &&
      (!!n.closest("[role=tablist]") ||
        !!n.parentElement?.parentElement?.querySelector(
          "[role=tab][aria-selected=true]",
        )) &&
      !n.closest("a,form button,tbody,[role=row]") &&
      !n.querySelector("a,button,input,[role=button]"),
    selected: n.getAttribute("aria-selected"),
    kind: n.closest(".ant-tabs") ? "ant" : "custom",
    disabled: n.getAttribute("aria-disabled") === "true",
    region: !!n.getAttribute("aria-controls"),
  }));
  const known = allowed.test(info.label);
  if (
    !info.safe ||
    info.selected !== "false" ||
    !info.label ||
    info.label.length > 80 ||
    /save|submit|create|remove|delete|send|reset|invite|logout|disable|enable|add |edit |export|import|upload|merge|update|switch organisation/i.test(
      info.label,
    )
  )
    return { known, info };
  let v = await verify(
    p,
    { strategy: "role", role: "tab", name: info.label, exact: true },
    h,
  );
  if (!v.identityMatch)
    v = await verify(
      p,
      {
        strategy: "css",
        value: scope + ":has-text(" + JSON.stringify(info.label) + ")",
        name: info.label,
      },
      h,
    );
  return { known, info, v: v.identityMatch && v.count === 1 ? v : null };
}
export async function inspectRecordTabs({
  p,
  c,
  url,
  pattern,
  bindings,
  issues,
  guard,
  restrict,
  previous,
}) {
  const tabs = [];
  await guard();
  for (const h of await p.locator(scope).elementHandles()) {
    const { known, info, v } = await identify(p, h);
    if (info.selected !== "false") continue;
    const tab = {
      name: known ? info.label : undefined,
      trigger: known ? v : undefined,
      runtimeOnly: !known && !!v,
      kind: info.kind,
      disabled: info.disabled,
      region: info.region,
      interactive: info.safe,
      hasLabel: !!info.label,
      status: "unverified",
    };
    const prior = previous?.tabs.find(
      (t) => t.name && t.name === tab.name && t.status === "selected",
    );
    tabs.push(prior ? { tab: prior, v: null } : { tab, v });
  }
  if (tabs.length > 8) throw Error("inventory");
  const restore = async () => {
    if (issues.has("auth")) throw Error("auth");
    if (
      pattern.endsWith("/history") &&
      bindings.has(p.url()) &&
      template(c, p.url())?.startsWith("/customers/") &&
      p.url().slice(0, p.url().lastIndexOf("/")) ===
        url.slice(0, url.lastIndexOf("/"))
    ) {
      await checkAuthMarkers(p, c);
      const back = p.getByRole("tab", { name: "History", exact: true });
      if ((await back.count()) !== 1) throw Error("restore");
      const node = await back.elementHandle(),
        verified = await identify(p, node);
      if (!verified.v || verified.info.label !== "History")
        throw Error("restore");
      await node.click({ timeout: 3500 });
      await p.waitForURL(url, { timeout: 12000 });
      await p.waitForFunction(
        () =>
          [...document.querySelectorAll("[role=tab][aria-selected=true]")].some(
            (n) => n.textContent.trim() === "History",
          ),
        undefined,
        { timeout: 8000 },
      );
      await guard();
      return;
    }
    const response = await p.goto(url, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) throw Error("restore");
    await locate(p, c.auth.successMarker).waitFor({ state: "visible" });
    await ready(p, { ...c, browser: { ...c.browser, timeoutMs: 14000 } });
    await guard();
  };
  for (const { tab, v } of tabs.sort(
    (a, b) => Number(!a.tab.name) - Number(!b.tab.name),
  )) {
    if (!v) continue;
    try {
      await guard();
      const l = locate(p, v);
      if ((await l.count()) !== 1) continue;
      const h = await l.elementHandle();
      const check = await identify(p, h);
      if (check.v?.id !== v.id) continue;
      await guard();
      await h.click({ timeout: 3500 });
      let observedUrl;
      const target = async () => {
        const now = p.url();
        if (issues.has("auth")) throw Error("auth");
        if (observedUrl && now !== observedUrl) return null;
        if (sameRecord(c, url, now)) return pattern;
        const initial = new URL(url),
          next = new URL(now);
        const customer = pattern.startsWith("/customers/");
        const suffix = customer
          ? initial.pathname.slice(0, initial.pathname.lastIndexOf("/"))
          : initial.pathname;
        const isRep = pattern.startsWith("/call-centre/");
        const normalize = (s) => s.replace(/%40/gi, "@");
        const exact = normalize(next.pathname) === normalize(initial.pathname);
        const sameParent = normalize(next.pathname).startsWith(
          normalize(suffix) + "/",
        );
        const leaf = next.pathname.split("/").pop();
        const tabPath =
          sameParent &&
          /^[A-Za-z][A-Za-z-]{0,45}$/.test(leaf) &&
          !/(?:create|delete|remove|save|export|edit|reset|send|merge|upload|logout)/i.test(
            leaf,
          );
        const keys = [...next.searchParams.keys()];
        const cleanQuery =
          keys.length <= 4 &&
          keys.every((k) => {
            const val = next.searchParams.get(k);
            if (
              exact &&
              pattern.startsWith(
                "/settings/global-settings/add-remove-user/",
              ) &&
              next.hash &&
              keys.length === 1
            ) {
              // Only inspect the selected tab of the identical user after its own filter is applied.
              // Never replay or persist the filter.
              const filterKey =
                /^[a-zA-Z][a-zA-Z0-9_.-]{0,44}$/.test(k) &&
                !/(auth|token|password|secret|session|redirect|callback|return|request|delete|reset|save|update|invite|send|url|email|credential|login|code)/i.test(
                  k,
                );
              const simple = /^[a-zA-Z0-9_.-]{1,64}$/.test(val);
              const dateRange = /^[0-9TZ+.,:| %_-]{8,130}$/.test(val);
              const publicFilter =
                /^(?:(?:organisation|organization|org|dealer|dealership|department|location|group|role|country|store|brand|branch|company|region|permission|roleGroup|user|team|tenant|account)(?:Code|Codes|Id|Ids)|(?:login|email|session)(?:History|Status|Type|Date|Time)|(?:filter|filters|pagination)\[(?:page|pageSize|type|status|id|organisationId)\])$/i.test(
                  k,
                );
              tab.filterShape = {
                filterKey,
                publicFilter,
                simple,
                dateRange,
                fieldSyntax: /^[a-zA-Z][a-zA-Z0-9_.-]{0,44}$/.test(k),
                structured: /[\[\]]/.test(k),
                scopeCode: /code$/i.test(k),
                isBoolean: /^(true|false)$/i.test(val),
                numeric: /^\d+$/.test(val),
              };
              return (filterKey || publicFilter) && (simple || dateRange);
            }
            if (isRep && k === "CreatedAt") {
              const copy = new URL(next);
              for (const key of keys)
                if (key !== "CreatedAt") copy.searchParams.delete(key);
              return sameRecord(c, url, copy.href);
            }
            return (
              /^(?:tab|tabKey|activeTab|view|type|status|page|pageSize|section|key|subTab)$/i.test(
                k,
              ) && /^[A-Za-z0-9_-]{1,45}$/.test(val)
            );
          });
        tab.navigation = {
          sameOrigin: initial.origin === next.origin,
          exact,
          sameParent,
          tabPath,
          cleanQuery,
          queryCount: keys.length,
          fragment: !!next.hash,
        };
        const policyPath =
          (customer
            ? suffix.slice(0, suffix.lastIndexOf("/"))
            : initial.pathname.slice(0, initial.pathname.lastIndexOf("/"))) +
          "/record" +
          (tabPath ? "/" + leaf : "");
        if (
          initial.origin === next.origin &&
          !next.username &&
          !next.password &&
          (!next.hash ||
            (exact &&
              /^#(?:(?:tab|section)=)?[a-z0-9_-]{1,48}$/i.test(next.hash))) &&
          cleanQuery &&
          (exact || tabPath) &&
          routeUrl(c, initial.origin + policyPath)
        ) {
          observedUrl = now;
          return (
            (customer ? "/customers/customer-list/{id}" : pattern) +
            (next.hash ? "#{tab}" : tabPath ? "/{tab}" : "?{tab}")
          );
        }
        if (
          bindings.has(now) &&
          pattern.startsWith("/customers/") &&
          now.substring(0, now.lastIndexOf("/")) ===
            url.substring(0, url.lastIndexOf("/")) &&
          template(c, now)
        )
          return template(c, now);
        if (
          pattern.startsWith("/customers/") &&
          now.slice(0, now.lastIndexOf("/")) ===
            url.slice(0, url.lastIndexOf("/")) &&
          routeUrl(c, now) === now
        ) {
          const leaf = now.split("/").pop();
          if (
            /^(?:notes|activities|tasks|consents|timeline|leads|appointments|communication|communications|subscriptions|preferences|opportunities|loyalty|documents|marketing|transactions|customer-history|interactions|contact-history|service-history|vehicle-history|contact-details|preferences|sales|changes)$/.test(
              leaf,
            )
          )
            return "/customers/customer-list/{id}/" + leaf;
        }
        if (
          (pattern.startsWith("/settings/") ||
            pattern.startsWith("/customers/")) &&
          new URL(now).origin + new URL(now).pathname === url &&
          !new URL(now).hash &&
          /^\?tab=[a-zA-Z_-]{1,36}$/.test(new URL(now).search) &&
          c.application.semanticQueryKeys.includes("tab")
        )
          return pattern;
        return null;
      };
      await p
        .waitForFunction(
          (name) =>
            [
              ...document.querySelectorAll("[role=tab][aria-selected=true]"),
            ].some((n) => n.textContent.trim().replace(/\s+/g, " ") === name),
          v.name,
          { timeout: 4500 },
        )
        .catch(() => {});
      if (process.argv.includes("--settled-view")) {
        await p
          .waitForFunction(
            () =>
              !!document.querySelector("[role=tab][aria-selected=true]") &&
              !document.querySelector(".ant-spin-spinning"),
            undefined,
            { timeout: 8000 },
          )
          .catch(() => issues.add("timeout"));
        await ready(p, {
          ...c,
          browser: { ...c.browser, timeoutMs: 9000 },
        }).catch(() => issues.add("timeout"));
      }
      const dest = await target();
      if (!dest) {
        tab.status = "outside_binding";
        break;
      }
      await checkAuthMarkers(p, c);
      await ready(p, {
        ...c,
        browser: { ...c.browser, timeoutMs: 6000 },
      }).catch(() => issues.add("timeout"));
      if ((await target()) !== dest) {
        tab.status = "route_changed";
        break;
      }
      if (
        (await l.count()) === 1 &&
        (await l.getAttribute("aria-selected")) === "true"
      ) {
        const scan = await inspect(p);
        await checkAuthMarkers(p, c);
        if ((await target()) !== dest) {
          tab.status = "route_changed";
          break;
        }
        if (!scan.state.elements.length) tab.status = "empty_panel";
        if (scan.state.elements.length) {
          tab.status = "selected";
          tab.destination = dest;
          tab.elements = scan.state.elements.map(restrict);
        }
      } else tab.status = "selection_unconfirmed";
      try {
        await restore();
      } catch {
        issues.add("restore_failed");
        break;
      }
    } catch {
      issues.add("tab_incomplete");
      break;
    }
  }
  return tabs.map((t) => t.tab);
}
