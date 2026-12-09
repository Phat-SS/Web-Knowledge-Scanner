import { hash } from "../dist/config.js";
import { locate } from "../dist/locate.js";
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
    /^(?:acquisition|activity|address|allocation|amount|appointment|appointments|assigned|average|brand|by|campaign|category|city|closed|code|company|contact|conversion|converted|count|country|created|customer|customers|date|dealer|dealership|description|details|district|due|email|end|enquiry|enquiries|first|follow|from|full|gender|group|history|in|interest|last|lead|leads|location|lost|make|management|mobile|model|monthly|name|new|no|number|of|open|organisation|other|outcome|overall|owner|pending|performance|phone|pipeline|postcode|postal|primary|priority|product|province|qualified|rating|received|region|report|sales|score|search|select|service|source|stage|start|state|status|street|suburb|summary|team|template|time|to|total|type|up|updated|vehicle|vin|weekly|won|year|legal|rate|identification|place|issue|issued|tax|business|registration|middle|preferred|method|birth|test|drive|expected|delivery|purchase|expiry|expiration|company|representative|contact|insurance|policy|plate|chassis|engine|license|licence|trading|trader|trades|dealer|consultant|consultants|consultation|ranking|rank|ratio|percentage|percent|brand|vehicle|models|classification|distribution|quantity|revenue|advisor|adviser)$/i;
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
  if (el.matches(".ant-empty-description h5")) {
    const card = el.closest(".ant-card");
    if (el.textContent.trim() === "No Data") {
      const heading = '.ant-empty-description h5:text-is("No Data")';
      const title =
        card
          ?.querySelector(".ant-card-head-title")
          ?.textContent.toLowerCase() ?? "";
      for (const term of [
        "Qualified vs Unqualified",
        "Payment Method Distribution",
        "Lead Acquisition by Province/City",
        "Conversion Rate by Car Model",
        "Lead Source",
        "Lead Classification Type",
        "Lead Acquisition by Ward",
        "Model",
      ]) {
        if (title.includes(term.toLowerCase()))
          candidates.push(
            ".ant-card:has(.ant-card-head-title:has-text(" +
              JSON.stringify(term) +
              ")) " +
              heading,
          );
      }
    }

    for (const name of [
      "lead-acquisition-by-location-chart-card",
      "lead-source-chart-card",
      "lead-classification-chart-card",
      "conversion-rate-chart",
      "lms-global-report--section",
    ]) {
      if (card?.classList.contains(name))
        sets.push("." + name + " .ant-empty-description h5");
    }
  }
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
  // Anchor decorations to the business control or section that contains them.
  const sorter = ".ant-table-column-sorter-inner";
  if (th && owner && action[0] === "sort-column") {
    const title = label(th.querySelector(".ant-table-column-title"));
    const column = title
      ? "th:has(.ant-table-column-title:text-is(" + JSON.stringify(title) + "))"
      : null;
    // The final header has an explicit component class in this table.
    for (const root of [
      column,
      th.matches(".ant-table-row-cell-last") &&
        ".conversion-rate-chart th.ant-table-row-cell-last",
    ].filter(Boolean)) {
      candidates.push(root + " " + (el.matches(sorter) ? sorter : leaf));
      ownerCss.push(root + " .ant-table-column-sorters");
    }
  }
  if (field && owner) {
    const caption = field.querySelector("label");
    for (const value of [caption?.getAttribute("title"), label(caption)]) {
      if (!value || !value.split(/ +/).every((w) => labelWords.test(w)))
        continue;
      const literal = JSON.stringify(value);
      for (const anchor of [
        "label[title=" + literal + "]",
        "label:has-text(" + literal + ")",
      ]) {
        const query = ".ant-form-item:has(" + anchor + ") " + action[1];
        candidates.push(query);
        ownerCss.push(query);
        sets.push(query);
      }
    }
  }
  // Repeated field labels occur in distinct sections of the same lead dialog.
  // Use a neighbouring field's schema label to identify the correct section.
  if (field && owner && field.closest(".ant-modal")) {
    const title = field.querySelector("label")?.getAttribute("title");
    if (["Email", "Address", "Phone Number"].includes(title)) {
      const target =
        ".ant-form-item:has(label[title=" +
        JSON.stringify(title) +
        "]) " +
        action[1];
      let branch = field;
      while (branch.parentElement && !branch.matches(".ant-modal")) {
        for (const [sibling, before] of [
          [branch.previousElementSibling, true],
          [branch.nextElementSibling, false],
        ]) {
          if (!sibling) continue;
          for (const anchor of [
            "First Name",
            "Legal Name",
            "Tax Number",
            "Preferred Contact Method",
            "Phone Number",
            "Email",
            "Suburb",
            "Country",
            "Identification Number",
            "Name",
            "Make",
            "Sales Owner",
          ]) {
            const reference = "label[title=" + JSON.stringify(anchor) + "]";
            if (!sibling.querySelector(reference)) continue;
            const root = before
              ? sibling.localName +
                ":has(" +
                reference +
                ") + " +
                branch.localName
              : branch.localName +
                ":has(+ " +
                sibling.localName +
                " " +
                reference +
                ")";
            const css = root + (branch === field ? target : " " + target);
            const nodes = document.querySelectorAll(css);
            if (nodes.length === 1 && nodes[0] === owner) {
              ownerCss.unshift(css);
              if (el === owner) candidates.unshift(css);
            }
          }
        }
        branch = branch.parentElement;
      }
    }
  }
  if (el.matches("table")) {
    for (const header of el.querySelectorAll("thead th")) {
      const title = label(
        header.querySelector(".ant-table-column-title") ?? header,
      );
      if (title)
        candidates.push(
          "main table:has(th:text-is(" + JSON.stringify(title) + "))",
          "main table:has(.ant-table-column-title:text-is(" +
            JSON.stringify(title) +
            "))",
        );
    }
  }
  for (const cls of [
    "ant-empty-description",
    "report-summary",
    "ant-notification-notice-icon-error",
    "ant-message-error",
    "ant-modal",
    "ant-input-affix-wrapper-disabled",
    "ant-table-middle",
    "ant-table-scroll",
    "lms-global-report--section",
  ]) {
    if (el.classList.contains(cls)) sets.push(leaf + "." + cls);
    else if (el.closest("." + cls)) sets.push("." + cls + " " + leaf);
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

function baselineKey(n) {
  const a = n.attributes;
  return hash([
    { frameChain: [], containerChain: [] },
    clean(n.role),
    [a.testId, a.id, a.name].find(stable) ?? clean(n.name),
    a.tag,
    a.type,
  ]);
}

// Notices may expire during the rest of the inventory. Prove their membership
// while the collection exists, including the exclusions from earlier captures.
async function sampleNotices(page, group, selectors) {
  const errorIcon = group.signature === "anticon-close-circle";
  const css = errorIcon
    ? ".ant-notification-notice-icon.anticon-close-circle"
    : ".ant-notification-notice-close .anticon-close";
  const members = await page.locator(css).elementHandles();
  try {
    if (members.length < 2) return null;
    const keys = await Promise.all(
      members.map(async (h) => baselineKey(await h.evaluate(inspectNode))),
    );
    if (!keys.every((key) => key === group.baselineGroup)) return null;
    for (const selector of selectors) {
      const loc = locate(page, selector);
      if (
        await loc.evaluateAll(
          (hits, nodes) => hits.length === 1 && nodes.includes(hits[0]),
          members,
        )
      )
        return null;
    }
    const exact = await page.evaluate(
      ({ css, nodes, signature }) => {
        const hits = [...document.querySelectorAll(css)];
        const eligible = [...document.querySelectorAll("[role=img]")].filter(
          (el) =>
            el.classList.contains(signature) &&
            !el.closest(
              "header,aside,main,footer,nav,.ant-select-arrow,.ant-select-clear,.ant-select-dropdown,.ant-calendar-picker,.ant-table,.ant-tabs,.ant-pagination,.ant-form-item",
            ),
        );
        return [eligible, hits].every(
          (list) =>
            list.length === nodes.length &&
            list.every((el) => nodes.includes(el)),
        );
      },
      { css, nodes: members, signature: group.signature },
    );
    return exact
      ? {
          css,
          nodes: members.length,
          action: errorIcon ? "no-action-marker" : "dismiss-notice",
          observation: "live-notice-collection",
          observedAt: new Date().toISOString(),
        }
      : null;
  } finally {
    await Promise.all(members.map((h) => h.dispose()));
  }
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
    for (const group of groups.filter(
      (g) =>
        g.area === "page" &&
        g.role === "img" &&
        ["anticon-close-circle", "anticon-close"].includes(g.signature),
    )) {
      group.noticeProof = await sampleNotices(
        page,
        group,
        selectors.get(group.baselineGroup) ?? [],
      );
    }
    for (const h of handles) {
      const n = await h.evaluate(inspectNode);
      if (!roles.includes(n.role)) continue;
      const key = baselineKey(n);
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
      if (g.noticeProof) {
        g.groupOnly.push(g.noticeProof);
        g.verifiedLiveCount = g.noticeProof.nodes;
        continue;
      }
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
        else {
          // A mixed collection can contain several independently identifiable subsets.
          // Compare every selector against the sampled handles; a count alone is insufficient.
          const subsets = await page.evaluate(
            ({ rules, nodes }) => {
              const available = new Map(nodes.map((node, i) => [node, i]));
              const matches = [];
              for (const rule of rules) {
                let hits;
                try {
                  hits = [...document.querySelectorAll(rule)];
                } catch {
                  continue;
                }
                if (hits.length && hits.every((node) => available.has(node)))
                  matches.push({
                    css: rule,
                    indices: hits.map((node) => available.get(node)),
                  });
              }
              return matches.sort(
                (a, b) => a.indices.length - b.indices.length,
              );
            },
            { rules: [...sets], nodes: members },
          );
          const covered = new Set();
          for (const match of subsets) {
            if (match.indices.some((i) => covered.has(i))) continue;
            if (match.indices.length === 1) {
              if (
                !(
                  await verify(
                    page,
                    { strategy: "css", value: match.css },
                    members[match.indices[0]],
                  )
                ).identityMatch
              )
                continue;
              g.individual.push({
                action,
                css: match.css,
                ...(ownerLocator && { ownerLocator }),
              });
            } else
              g.groupOnly.push({
                ...item,
                css: match.css,
                nodes: match.indices.length,
              });
            match.indices.forEach((i) => covered.add(i));
          }
          if (covered.size < members.length)
            g.unresolved.push({
              ...item,
              nodes: members.length - covered.size,
            });
        }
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
