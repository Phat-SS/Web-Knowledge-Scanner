// Executed in the browser against an observed handle. Never read field values,
// hidden input data, table cells, HTML, network payloads or storage.
export const inventory =
  "h1,h2,h3,h4,h5,h6,header,nav,main,aside,footer,form,label,button,a[href],input:not([type=hidden]),textarea,select,table,dialog,summary,iframe,[role],[aria-expanded],[title],canvas";

// Build CSS from component structure and configured static routes only. Repeated
// rows with the same structure deliberately produce no direct selector.
export function structuralFallback(
  n: Element,
  { routes, within }: { routes: string[]; within?: Node },
) {
  const root = within ?? n.getRootNode();
  if (!(
    root instanceof Document ||
    root instanceof ShadowRoot ||
    root instanceof Element
  ))
    return [];
  const tags = /^[a-z][a-z0-9-]*$/;
  const token = /^[a-z][a-z-]{0,45}$/;
  const signatures = (el: Element) => {
    const tag = el.localName;
    if (!tags.test(tag)) return [];
    const choices: string[] = [];
    for (const key of ["role", "type", "data-icon"]) {
      const v = el.getAttribute(key);
      if (v && token.test(v)) choices.push(tag + "[" + key + '="' + v + '"]');
    }
    const href = el.getAttribute("href");
    if (
      tag === "a" &&
      href &&
      routes.includes(href) &&
      /^\/[a-z/-]+$/.test(href)
    )
      choices.push('a[href="' + href + '"]');
    const classes = Array.from(el.classList).filter(
      (c) =>
        /^(?:ant-|anticon-|fa-)[a-z-]{1,48}$/.test(c) &&
        !/(?:active|selected|focused|hover|disabled|hidden|open|checked|loading|error)$/.test(
          c,
        ),
    );
    if (classes.length) choices.push(tag + "." + classes.slice(0, 3).join("."));
    return [...choices, tag];
  };
  const leaves = signatures(n);
  for (const child of n.querySelectorAll(
    "a[href],svg[data-icon],input[type]",
  )) {
    for (const sig of signatures(child).filter((s) => s.includes("["))) {
      if (leaves.length < 20) leaves.push(n.localName + ":has(" + sig + ")");
    }
    if (leaves.length >= 20) break;
  }
  const unique = (s: string) => {
    const hits = root.querySelectorAll(s);
    return hits.length === 1 && hits[0] === n;
  };
  for (const leaf of leaves) if (unique(leaf)) return [leaf];
  let path = leaves[0];
  for (
    let parent = n.parentElement;
    parent && parent !== within;
    parent = parent.parentElement
  ) {
    const scopes = signatures(parent);
    // A menu entry or form field can identify its icon, label or separator.
    if (
      parent.matches(
        "li,button,label,.ant-form-item,[role=menuitem],[role=tab]",
      )
    ) {
      for (const child of Array.from(
        parent.querySelectorAll("a[href],svg[data-icon],input[type]"),
      ).slice(0, 6)) {
        for (const sig of signatures(child).filter((s) => s.includes("[")))
          scopes.push(parent.localName + ":has(" + sig + ")");
      }
    }
    for (const scope of scopes) {
      for (const leaf of leaves) {
        const s = scope + " " + leaf;
        if (unique(s)) return [s];
      }
      const s = scope + " > " + path;
      if (unique(s)) return [s];
    }
    path = scopes[0] + " > " + path;
    if (path.length > 240) break;
  }
  return [];
}
export function inspectNode(n: Element) {
  const tag = n.localName;
  const attr = (key: string) => n.getAttribute(key) ?? "";
  const row =
    !!n.closest("[role=option],tbody,[role=gridcell],[role=cell]") ||
    (!!n.closest("[role=row]") && !n.closest("[role=columnheader]"));
  const labelText = (el: Element): string =>
    Array.from(el.childNodes)
      .map((child) =>
        child.nodeType === Node.TEXT_NODE
          ? (child.textContent ?? "")
          : child instanceof Element &&
              !child.matches("input,select,textarea,script,style,option")
            ? labelText(child)
            : "",
      )
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  const type = attr("type");
  const inputRoles: Record<string, string> = {
    search: "searchbox",
    checkbox: "checkbox",
    radio: "radio",
    button: "button",
    submit: "button",
    range: "slider",
    number: "spinbutton",
  };
  const roles: Record<string, string> = {
    button: "button",
    a: "link",
    textarea: "textbox",
    select: (n as HTMLSelectElement).multiple ? "listbox" : "combobox",
    input: inputRoles[type] ?? "textbox",
    table: "table",
    dialog: "dialog",
    form: "form",
    nav: "navigation",
    main: "main",
    aside: "complementary",
    summary: "button",
  };
  const role =
    attr("role") || roles[tag] || (/^h[1-6]$/.test(tag) ? "heading" : tag);
  const textRoles = [
    "tab",
    "menuitem",
    "menuitemcheckbox",
    "menuitemradio",
    "button",
    "link",
    "treeitem",
    "switch",
    "checkbox",
    "radio",
  ];
  const ariaText = (el: Element): string =>
    Array.from(el.childNodes)
      .map((child) => {
        if (child.nodeType === Node.TEXT_NODE) return child.textContent ?? "";
        if (!(child instanceof Element)) return "";
        if (child.matches("input,select,textarea,script,style,option"))
          return "";
        const childAria = child.getAttribute("aria-label")?.trim();
        if (
          childAria &&
          (child.getAttribute("role") === "img" || child.localName === "svg")
        )
          return childAria;
        return ariaText(child);
      })
      .join("")
      .replace(/\s+/g, " ")
      .trim();
  const canReadText =
    !row && !n.querySelector("input,textarea,table,select,[role=grid]");
  const text =
    tag === "label" && !row
      ? labelText(n)
      : canReadText &&
          ([
            "button",
            "a",
            "label",
            "option",
            "summary",
            "h1",
            "h2",
            "h3",
            "h4",
            "h5",
            "h6",
          ].includes(tag) ||
            textRoles.includes(role))
        ? (n.textContent?.replace(/\s+/g, " ").trim().slice(0, 181) ?? "")
        : "";
  const ariaName =
    canReadText &&
    (["button", "a", "summary"].includes(tag) || textRoles.includes(role))
      ? ariaText(n).slice(0, 181)
      : "";
  const label =
    "labels" in n
      ? Array.from((n as HTMLInputElement).labels ?? [], (l) =>
          labelText(l),
        ).join(" ")
      : "";
  const formLabelEl =
    !row && !label && ["input", "textarea", "select"].includes(tag)
      ? n.closest(".ant-form-item")?.querySelector(".ant-form-item-label label")
      : null;
  const formLabel = formLabelEl ? labelText(formLabelEl).slice(0, 181) : "";
  const labelled = attr("aria-labelledby")
    .split(/\s+/)
    .filter(Boolean)
    .map((id) => n.ownerDocument.getElementById(id)?.textContent ?? "")
    .join(" ");
  const imageLabel = n.querySelector("img[alt]")?.getAttribute("alt") ?? "";
  const name = row
    ? ""
    : attr("aria-label") ||
      labelled ||
      label ||
      text ||
      attr("title") ||
      attr("placeholder") ||
      formLabel ||
      imageLabel;
  const attributes: Record<string, string | boolean | number | null> = { tag };
  for (const key of [
    "id",
    "name",
    "title",
    "data-component",
    "placeholder",
    "type",
    "aria-label",
    "aria-expanded",
    "aria-controls",
    "aria-multiselectable",
    "aria-haspopup",
    "aria-disabled",
    "aria-required",
    "aria-readonly",
    "aria-pressed",
    "aria-labelledby",
    "aria-owns",
    "aria-selected",
    "aria-checked",
    "aria-modal",
    "aria-current",
    "aria-sort",
    "target",
    "min",
    "max",
    "step",
    "maxlength",
    "autocomplete",
    "pattern",
  ]) {
    if (!row && n.hasAttribute(key)) attributes[key] = attr(key);
  }
  if (!row && n.hasAttribute("data-testid"))
    attributes.testId = attr("data-testid");
  for (const key of ["required", "readOnly", "multiple", "checked"] as const)
    if (key in n) attributes[key] = Boolean((n as HTMLInputElement)[key]);
  if (label && !row) attributes.label = label;
  const parent = n.parentElement?.closest(
    "[role=dialog],dialog,form,section,[role=region]",
  );
  const parentTest = parent?.getAttribute("data-testid") ?? "",
    parentName = parent?.getAttribute("aria-label") ?? "";
  const parentRole =
    parent?.getAttribute("role") ??
    { dialog: "dialog", form: "form", section: "region" }[
      parent?.localName ?? ""
    ] ??
    "";
  const columns =
    tag === "table" || role === "grid"
      ? Array.from(n.querySelectorAll("th,[role=columnheader]"), (h) => ({
          name: h.textContent?.trim() ?? "",
          sortable: h.hasAttribute("aria-sort"),
        }))
      : [];
  const rowActions =
    tag === "table"
      ? Array.from(
          n.querySelectorAll(
            "tbody button[data-action],tbody [role=button][data-action]",
          ),
          (button) => button.getAttribute("data-action") ?? "",
        )
      : [];
  const rowKey = n.getAttribute("data-row-key-column") ?? "";
  const rowCount =
    tag === "table"
      ? n.querySelectorAll("tbody tr").length
      : role === "grid"
        ? Array.from(n.querySelectorAll("[role=row]")).filter(
            (row) => !row.querySelector("[role=columnheader]"),
          ).length
        : 0;
  const ariaRows = Number(n.getAttribute("aria-rowcount"));
  const totalRows =
    Number.isSafeInteger(ariaRows) && ariaRows > 0 ? ariaRows : null;
  // Only structural UI classes are eligible. A candidate still needs live verification.
  const structuralSelectors = [tag];
  const safeUiClass = (v: string) =>
    /^(?:ant-(?:layout|menu|tabs|table|pagination|card|modal|drawer|form|select|tree|input|picker|checkbox|switch|btn|dropdown|breadcrumb|page-header|collapse|alert|tag|badge)|anticon|ant|icon|btn|menu|form|layout|toolbar|header|sidebar|footer)-[a-z-]{1,42}$/.test(
      v,
    ) &&
    !/(?:active|selected|focused|hover|disabled|hidden|open|checked|loading|error|warning|validating)$/.test(
      v,
    );
  const iconAttr = !row
    ? (n.querySelector("svg[data-icon]")?.getAttribute("data-icon")?.trim() ??
      "")
    : "";
  if (iconAttr && /^[a-z0-9-]{2,40}$/.test(iconAttr)) {
    structuralSelectors.unshift(
      tag + ':has(svg[data-icon="' + iconAttr + '"])',
    );
  }
  let suffix = tag;
  let ancestor: Element | null = n;
  for (
    let depth = 0;
    ancestor && depth < 4;
    depth++, ancestor = ancestor.parentElement
  ) {
    const classes = Array.from(ancestor.classList).filter(safeUiClass);
    for (const cls of classes.slice(0, 4)) {
      structuralSelectors.push(
        depth ? "." + cls + " > " + suffix : tag + "." + cls,
      );
    }
    if (depth) suffix = ancestor.localName + " > " + suffix;
  }
  // Landmarks and instrumented containers often distinguish repeated icons and
  // controls even when the leaf has no accessible name. Do not use row values.
  const anchored = new Set<string>();
  const documentRoot = n.getRootNode();
  if (documentRoot instanceof Document || documentRoot instanceof ShadowRoot) {
    const anchors = (node: Element) => {
      const parts: string[] = [];
      const testId = node.getAttribute("data-testid");
      if (testId && /^[a-zA-Z][a-zA-Z_-]{1,64}$/.test(testId))
        parts.push('[data-testid="' + testId + '"]');
      if (/^(aside|header|footer|main|nav|dialog)$/.test(node.localName))
        parts.push(node.localName);
      for (const cls of Array.from(node.classList)) {
        if (safeUiClass(cls)) parts.push("." + cls);
      }
      return parts;
    };
    const ariaLeaf =
      !row &&
      attr("aria-label").trim() &&
      /^[a-zA-Z0-9\s_-]{1,48}$/.test(attr("aria-label").trim())
        ? tag + "[aria-label=" + JSON.stringify(attr("aria-label").trim()) + "]"
        : null;
    const leaves = [
      ...(ariaLeaf ? [ariaLeaf] : []),
      tag,
      ...anchors(n)
        .map((a) => tag + (a === tag ? "" : a))
        .filter((a) => a !== tag),
    ];
    const addUnique = (selector: string) => {
      try {
        const matches = documentRoot.querySelectorAll(selector);
        if (matches.length === 1 && matches[0] === n) anchored.add(selector);
      } catch {
        // Ignore unsupported CSS selector syntax
      }
    };
    let parent = n.parentElement;
    for (
      let depth = 0;
      parent && depth < 6 && anchored.size < 3;
      depth++, parent = parent.parentElement
    ) {
      for (const anchor of anchors(parent)) {
        for (const leaf of leaves) addUnique(anchor + " " + leaf);
      }
    }
    if (!row && anchored.size === 0) {
      for (const child of Array.from(n.children).slice(0, 8)) {
        for (const anchor of anchors(child))
          addUnique(tag + ":has(> " + anchor + ")");
      }
    }
  }
  return {
    structuralSelectors: [...anchored, ...structuralSelectors],
    tag,
    text,
    ariaName,
    role,
    name,
    attributes,
    label: row ? "" : label,
    formLabel,
    row,
    parentTest,
    parentName,
    parentRole,
    columns,
    rowCount,
    totalRows,
    rowKey,
    rowActions,
    shadow: n.getRootNode() instanceof ShadowRoot,
    href: n instanceof HTMLAnchorElement ? n.href : null,
    pagination: !!n.closest(
      'nav[aria-label*="pagina" i],[role=navigation][aria-label*="pagina" i]',
    ),
  };
}
