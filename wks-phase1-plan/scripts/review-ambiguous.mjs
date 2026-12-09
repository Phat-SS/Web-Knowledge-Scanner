import { hash } from "../dist/config.js";
import { verify } from "../dist/capture.js";
import { inspectNode } from "../dist/extract.js";
import { clean } from "../dist/policy.js";

const stable = (v) =>
  typeof v === "string" &&
  /^[a-zA-Z_][\w-]{0,70}$/.test(v) &&
  !/[a-f\d]{8,}|\d{4,}/i.test(v);

// Return structural metadata and selectors only. Never use row content, notification text or field values.
function describe(el) {
  const area = el.closest("header,aside,main,footer,nav")?.localName ?? "page";
  const icon = [...el.classList].find((cl) =>
    /^anticon-[a-z-]{1,45}$/.test(cl),
  );
  const component = [
    "ant-select-arrow",
    "ant-select-clear",
    "ant-select-dropdown",
    "ant-calendar-picker",
    "ant-table",
    "ant-tabs",
    "ant-pagination",
    "ant-form-item",
  ].find((cl) => el.closest("." + cl));
  const signature = [icon, component].filter(Boolean).join(" ");
  const leaf = icon
    ? "." + icon
    : el.getAttribute("role")
      ? "[role=" + JSON.stringify(el.getAttribute("role")) + "]"
      : el.localName;
  const actions = [
    ["sort-column", ".ant-table-column-sorters"],
    ["dismiss-notice", ".ant-notification-notice-close"],
    ["close-dialog", "button.ant-modal-close"],
    ["clear-input", ".ant-input-clear-icon"],
    ["clear-date", ".ant-calendar-picker-clear"],
    ["open-date-menu", "a.ant-dropdown-trigger"],
    ["activate", "button,a[href],input,select,[role=button],[role=tab]"],
  ];
  const action = actions.find(([, css]) => el.closest(css));
  const owner = action && el.closest(action[1]);
  const ownerCss = [];
  const candidates = [];
  const sets = [];
  const labelWords =
    /^(?:acquisition|activity|address|allocation|amount|appointment|appointments|assigned|average|brand|by|campaign|category|city|closed|code|company|contact|conversion|converted|count|country|created|customer|customers|date|dealer|dealership|description|details|district|due|email|end|enquiry|enquiries|first|follow|from|full|gender|group|history|in|interest|last|lead|leads|location|lost|make|management|mobile|model|monthly|name|new|no|number|of|open|organisation|other|outcome|overall|owner|pending|performance|phone|pipeline|postcode|postal|primary|priority|product|province|qualified|rating|received|region|report|sales|score|search|select|service|source|stage|start|state|status|street|suburb|summary|team|template|time|to|total|type|up|updated|vehicle|vin|weekly|won|year)$/i;
  const label = (node) => {
    const t = node?.textContent
      ?.trim()
      .replace(/\s+/g, " ")
      .replace(/\s*[:*]\s*$/, "");
    return t &&
      t.length <= 56 &&
      t
        .split(/[ /%-]+/)
        .filter(Boolean)
        .every((w) => labelWords.test(w))
      ? t
      : null;
  };
  const th = el.closest("th");
  const field = el.closest(".ant-form-item");
  for (const [container, anchor, child] of [
    [th, "th", ".ant-table-column-title"],
    [field, ".ant-form-item", "label"],
  ]) {
    const t = label(container?.querySelector(child));
    if (!t) continue;
    const root =
      anchor + ":has(" + child + ":text-is(" + JSON.stringify(t) + "))";
    candidates.push(root + " " + leaf);
    if (owner) ownerCss.push(root + " " + action[1]);
  }
  for (const container of [
    ".ant-card",
    ".ant-calendar-picker",
    ".ant-form-item",
    ".ant-table",
    ".ant-modal-content",
  ]) {
    const box = el.closest(container);
    if (!box) continue;
    for (const child of box.querySelectorAll(
      "input[placeholder],label,.ant-card-head-title,h3,h4",
    )) {
      const input = child.matches("input");
      const text = input ? child.getAttribute("placeholder") : label(child);
      if (
        !text ||
        text.length > 55 ||
        !text.split(/[ -]+/).every((w) => labelWords.test(w))
      )
        continue;
      const anchor = input
        ? "input[placeholder=" + JSON.stringify(text) + "]"
        : child.localName + ":text-is(" + JSON.stringify(text) + ")";
      const root = container + ":has(" + anchor + ")";
      candidates.push(root + " " + leaf);
      if (owner) ownerCss.push(root + " " + action[1]);
    }
  }
  if (th) {
    const header = label(th.querySelector(".ant-table-column-title"));
    if (header) {
      for (const suffix of [".ant-table-column-sorters", leaf]) {
        const q =
          "th:has(.ant-table-column-title:text-is(" +
          JSON.stringify(header) +
          ")) " +
          suffix;
        candidates.push(q);
        if (owner) ownerCss.push(q);
      }
    }
  }
  if (field) {
    const name = label(field.querySelector("label"));
    if (name) {
      const root =
        ".ant-form-item:has(label:text-is(" + JSON.stringify(name) + "))";
      for (const section of [".ant-modal", "main", ".ant-drawer", "form"])
        if (field.closest(section)) {
          candidates.push(section + " " + root + " " + leaf);
          if (owner) ownerCss.push(section + " " + root + " " + action[1]);
        }
    }
  }
  const card = el.closest(".ant-card");
  for (const cls of [
    "conversion-rate-chart",
    "lead-acquisition-by-location-chart-card",
    "lms-global-report--section",
  ]) {
    if (card?.classList.contains(cls)) {
      candidates.push("." + cls + " " + leaf);
      sets.push("." + cls + " " + leaf);
      const title = label(th?.querySelector(".ant-table-column-title"));
      if (title)
        candidates.push(
          "." +
            cls +
            " th:has(.ant-table-column-title:text-is(" +
            JSON.stringify(title) +
            ")) " +
            leaf,
        );
    }
  }
  if (el.matches("header [role=separator]")) {
    candidates.push(
      "header [role=separator]:has(+ .tenant)",
      "header .tenant + [role=separator]",
      "header [role=separator]:has(+ .profile)",
    );
  }
  const fieldInput = field?.querySelector("input[id],select[id],textarea[id]");
  if (
    fieldInput &&
    /^[A-Za-z][A-Za-z_-]{1,64}$/.test(fieldInput.id) &&
    fieldInput.id
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .split(/[ _-]+/)
      .every((w) => labelWords.test(w))
  ) {
    const root =
      ".ant-form-item:has([id=" + JSON.stringify(fieldInput.id) + "])";
    candidates.push(root + " " + leaf);
    if (owner) ownerCss.push(root + " " + action[1]);
  }
  if (el.matches("[role=tabpanel]"))
    sets.push('main [role=tabpanel][aria-hidden="true"]');
  for (const cls of [
    "ant-notification-notice-icon",
    "ant-notification-close-icon",
    "ant-input-clear-icon",
    "ant-calendar-picker-clear",
    "ant-table-column-sorter-up",
    "ant-table-column-sorter-down",
  ]) {
    if (el.classList.contains(cls)) sets.push(leaf + "." + cls);
  }
  if (el.matches("header [role=separator]")) {
    const prev = el.previousElementSibling,
      next = el.nextElementSibling;
    for (const side of [prev, next]) {
      if (!side) continue;
      const sig = [...side.classList].filter((c) =>
        /^(ant-|crm-)[a-z-]{1,45}$/.test(c),
      );
      const child = side
        .querySelector("[data-icon]")
        ?.getAttribute("data-icon");
      const anchors = sig.map((c) => "." + c);
      if (child && /^[a-z-]{2,45}$/.test(child))
        anchors.push(side.localName + ':has([data-icon="' + child + '"])');
      for (const a of anchors) {
        if (side === prev)
          candidates.push("header " + a + " + [role=separator]");
        else if (!a.includes(":has"))
          candidates.push("header [role=separator]:has(+ " + a + ")");
      }
    }
  }
  for (const root of [
    ".ant-notification-notice-icon",
    ".ant-notification-notice-close",
    ".ant-modal-close",
    ".ant-calendar-picker",
    ".ant-form-item",
    ".ant-table-column-sorters",
    "main",
    "header",
  ]) {
    if (el.matches(root)) sets.push(leaf + root);
    else if (el.closest(root)) sets.push(root + " " + leaf);
  }
  if (icon) sets.push(leaf);
  return {
    area,
    signature,
    action: action?.[0] ?? "no-action-marker",
    ownerRule: action?.[1],
    candidates: [...new Set(candidates.filter((x) => !x.includes(">>")))],
    ownerCss: [...new Set(ownerCss)],
    sets,
  };
}

async function unique(page, handle, selectors) {
  for (const value of selectors)
    if ((await verify(page, { strategy: "css", value }, handle)).identityMatch)
      return value;
  return null;
}

export async function reviewAmbiguities(page, previous, capture) {
  const groups = previous.ambiguousGroups.map((g) => ({
    ...g,
    live: [],
    individual: [],
    groupOnly: [],
    unresolved: [],
  }));
  const selectors = new Map();
  function remember(key, s) {
    if (!selectors.has(key)) selectors.set(key, []);
    selectors.get(key).push(s);
  }
  for (const e of capture.state.elements) {
    const l = e.locators.find((x) => x.id === e.preferredLocatorId);
    if (l && !e.scope.containerChain.length)
      remember(
        e.attributes.legacyElementKey ?? e.elementId.split(".").at(-1),
        l,
      );
  }
  for (const v of previous.verified)
    remember(v.baselineGroup, { strategy: "css", value: v.css });
  const roles = [...new Set(groups.map((g) => g.role))];
  const query = roles
    .flatMap((r) =>
      r === "heading"
        ? ["h1,h2,h3,h4,h5,h6,[role=heading]"]
        : [
            r === "img"
              ? "img,[role=img]"
              : r === "div"
                ? "div[title],div[aria-expanded],div[role=div]"
                : '[role="' + r + '"]',
            ...(["canvas", "table"].includes(r) ? [r] : []),
          ],
    )
    .join(",");
  const handles = await page.locator(query).elementHandles();
  try {
    for (const h of handles) {
      const n = await h.evaluate(inspectNode);
      if (!roles.includes(n.role)) continue;
      const a = n.attributes,
        key = hash([
          { frameChain: [], containerChain: [] },
          clean(n.role),
          [a.testId, a.id, a.name].find(stable) ?? clean(n.name),
          a.tag,
          a.type,
        ]);
      if (!groups.some((g) => g.baselineGroup === key)) continue;
      const d = await h.evaluate(describe);
      const group = groups.find(
        (g) =>
          g.baselineGroup === key &&
          g.role === n.role &&
          g.area === d.area &&
          g.signature === d.signature,
      );
      if (!group) continue;
      let known = false;
      for (const sel of selectors.get(key) ?? [])
        if ((await verify(page, sel, h)).identityMatch) {
          known = true;
          break;
        }
      if (!known) group.live.push({ h, d });
    }
    for (const g of groups) {
      // Toasts can be replaced while the page is being inspected. Recheck their
      // membership together in one DOM observation, scoped to the notice container.
      const noticeRules = {
        "anticon-close-circle": [
          ".ant-notification-notice-icon",
          "no-action-marker",
        ],
        "anticon-close": [".ant-notification-notice-close", "dismiss-notice"],
      };
      const notice = noticeRules[g.signature];
      if (notice && g.area === "page" && g.role === "img" && g.live.length) {
        const [ancestor, action] = notice;
        const proof = await page.evaluate(
          ({ ancestor, icon, previous }) => {
            const eligible = [
              ...document.querySelectorAll("[role=img]"),
            ].filter(
              (el) =>
                el.classList.contains(icon) &&
                el.closest(ancestor) &&
                !el.closest("main,header,aside,footer,nav"),
            );
            const css =
              ancestor === ".ant-notification-notice-icon"
                ? ancestor + "." + icon
                : ancestor + " ." + icon;
            const selected = [...document.querySelectorAll(css)];
            const current = new Set(eligible);
            // Require continuity with every still-connected member of the original sample.
            const connected = previous.filter((el) => el.isConnected);
            if (
              !connected.length ||
              !connected.every((el) => current.has(el)) ||
              selected.length !== current.size ||
              !selected.every((el) => current.has(el)) ||
              current.size < 2
            )
              return null;
            return { nodes: selected.length, css };
          },
          { ancestor, icon: g.signature, previous: g.live.map((x) => x.h) },
        );
        if (proof) {
          g.verifiedLiveCount = proof.nodes;
          g.groupOnly.push({
            action,
            ...proof,
            observation: "refreshed-notice-collection",
          });
          continue;
        }
      }
      const remaining = new Map();
      for (const { h, d } of g.live) {
        let ownerLocator = null;
        if (d.ownerRule && d.ownerCss.length) {
          const owner = await h.evaluateHandle(
            (el, rule) => el.closest(rule),
            d.ownerRule,
          );
          try {
            if (owner.asElement())
              ownerLocator = await unique(page, owner.asElement(), d.ownerCss);
          } finally {
            await owner.dispose();
          }
        }
        const css = await unique(page, h, [...d.candidates, ...d.sets]);
        if (css) {
          g.individual.push({
            action: d.action,
            css,
            ...(ownerLocator && { ownerLocator }),
          });
          continue;
        }
        const key = JSON.stringify([d.action, ownerLocator]);
        if (!remaining.has(key))
          remaining.set(key, {
            action: d.action,
            sets: new Set(),
            ownerLocator,
            members: [],
          });
        const part = remaining.get(key);
        for (const selector of d.sets) part.sets.add(selector);
        part.members.push(h);
      }
      for (const {
        action,
        sets,
        members,
        ownerLocator,
      } of remaining.values()) {
        // Exclude already verified controls only if the resulting CSS matches precisely
        // the remaining live nodes. A candidate that contains a detached node fails.
        const knownCss = previous.verified
          .filter((x) => x.baselineGroup === g.baselineGroup)
          .map((x) => x.css)
          .concat(g.individual.map((x) => x.css));
        const css = await page.evaluate(
          ({ sets, nodes, knownCss, area }) => {
            const wanted = new Set(nodes);
            const exact = (hits) =>
              hits.length === wanted.size && hits.every((n) => wanted.has(n));
            for (const raw of sets) {
              for (const selector of [
                raw,
                ...(area === "page"
                  ? [raw + ":not(main *,header *,aside *,nav *,footer *)"]
                  : []),
              ]) {
                let hits;
                try {
                  hits = [...document.querySelectorAll(selector)];
                } catch {
                  continue;
                }
                if (exact(hits)) return selector;
                if (nodes.some((n) => !hits.includes(n))) continue;
                let filtered = selector;
                for (const exclude of knownCss) {
                  if (exclude.length > 160 || exclude.includes(":not("))
                    continue;
                  try {
                    if (
                      !hits.some((n) => !wanted.has(n) && n.matches(exclude)) ||
                      nodes.some((n) => n.matches(exclude))
                    )
                      continue;
                    filtered += ":not(" + exclude + ")";
                    hits = [...document.querySelectorAll(filtered)];
                    if (exact(hits)) return filtered;
                  } catch {
                    continue;
                  }
                }
              }
            }
            return null;
          },
          {
            sets: [...sets, ...(g.collectionCss ? [g.collectionCss] : [])],
            nodes: members,
            knownCss,
            area: g.area,
          },
        );
        const item = {
          action,
          nodes: members.length,
          ...(ownerLocator && { ownerLocator }),
        };
        if (
          css &&
          members.length === 1 &&
          (await verify(page, { strategy: "css", value: css }, members[0]))
            .identityMatch
        ) {
          g.individual.push({
            action,
            css,
            ...(ownerLocator && { ownerLocator }),
          });
        } else if (css && members.length > 1)
          g.groupOnly.push({ ...item, css });
        else g.unresolved.push(item);
      }
    }
    return {
      observedAt: new Date().toISOString(),
      priorNodes: previous.unresolved,
      groups: groups.map((g) => ({
        baselineGroup: g.baselineGroup,
        role: g.role,
        area: g.area,
        signature: g.signature,
        priorNodes: g.nodes,
        liveNodes: g.verifiedLiveCount ?? g.live.length,
        individual: g.individual,
        groupOnly: g.groupOnly,
        unresolved: g.unresolved,
      })),
    };
  } finally {
    await Promise.all(handles.map((h) => h.dispose()));
  }
}
