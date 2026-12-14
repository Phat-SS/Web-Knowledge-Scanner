import type { Page } from "playwright";

/** One DOM element as seen in the browser, before locators are derived. */
export interface Raw {
  wks: string;
  tag: string;
  role: string;
  name: string;
  text: string;
  ariaLabel: string | null;
  title: string | null;
  placeholder: string | null;
  nameAttr: string | null;
  id: string | null;
  testid: string | null;
  href: string | null;
  inputType: string | null;
  disabled: boolean;
  readOnly: boolean;
  checked: boolean | null;
  selected: boolean | null;
  expanded: boolean | null;
  widget: string | null;
  variant: string | null;
  interactive: boolean;
  popup: boolean;
  customClasses: string[];
  icons: string[];
  field: {
    kind: string;
    label: string | null;
    labelSel: string | null;
    required: boolean;
    help: string | null;
    maxLength: string | null;
    controlSel: string;
  } | null;
  container: {
    kind: string;
    title: string | null;
    scope: string | null;
  };
}

export interface TableRaw {
  headers: string[];
  sortable: string[];
  rowCount: number;
  empty: boolean;
  hasSelection: boolean;
  pagination: { present: boolean; total: string | null; pageSizeOptions: boolean };
  rowActions: { tag: string; text: string; aria: string | null; icon: string | null; href: string | null }[];
  rowLinks: string[];
  container: string | null;
}

export interface Structure {
  headings: string[];
  breadcrumbs: string[];
  tables: TableRaw[];
  alerts: string[];
  accessDenied: boolean;
  emptyStates: number;
}

/* ------------------------------------------------------------------------- */
/* Everything below `collectInPage` / `structureInPage` is serialised into the  */
/* page: it must not close over anything outside its own body.                 */
/* ------------------------------------------------------------------------- */

export function collectInPage(arg: {
  root: string | null;
  prefix: string;
  max: number;
}): Raw[] {
  const { root, prefix, max } = arg;
  const rootEl: Element | null = root
    ? document.querySelector(root)
    : document.body;
  if (!rootEl) return [];
  const clean = (s: string | null | undefined) =>
    (s ?? "").replace(/\s+/g, " ").trim();
  const visible = (e: Element) => {
    const r = e.getBoundingClientRect();
    const s = getComputedStyle(e);
    return (
      r.width > 0 &&
      r.height > 0 &&
      s.visibility !== "hidden" &&
      s.display !== "none"
    );
  };
  const quote = (s: string) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  const SELECTOR = [
    "button",
    "a[href]",
    "input:not([type=hidden])",
    "textarea",
    "select",
    "[role=button]",
    "[role=tab]",
    "[role=menuitem]",
    "[role=link]",
    "[role=checkbox]",
    "[role=radio]",
    "[role=switch]",
    "[role=combobox]",
    "[role=treeitem]",
    ".ant-select",
    ".ant-picker",
    ".ant-upload",
    "th.ant-table-column-has-sorters",
    "[data-testid]",
  ].join(",");
  const SKIP =
    ".ant-table-tbody, .ant-select-dropdown, .ant-picker-dropdown, .ant-tooltip, .ant-message, .ant-notification, .ant-pagination-item";

  const roleOf = (e: Element): string => {
    const r = e.getAttribute("role");
    if (r) return r;
    const t = e.tagName.toLowerCase();
    if (t === "button") return "button";
    if (t === "a") return "link";
    if (t === "select") return "combobox";
    if (t === "textarea") return "textbox";
    if (t === "th") return "columnheader";
    if (e.classList.contains("ant-select")) return "combobox";
    if (e.classList.contains("ant-picker")) return "textbox";
    if (t === "input") {
      const ty = (e as HTMLInputElement).type;
      if (ty === "checkbox" || ty === "radio") return ty;
      if (ty === "search") return "searchbox";
      if (ty === "submit" || ty === "button" || ty === "reset") return "button";
      if (ty === "number") return "spinbutton";
      if (ty === "range") return "slider";
      return "textbox";
    }
    return "generic";
  };

  const containerOf = (
    e: Element,
  ): { kind: string; title: string | null; scope: string | null } => {
    const dlg = e.closest(".ant-modal, .ant-drawer");
    if (dlg) {
      const drawer = dlg.classList.contains("ant-drawer");
      const title = clean(
        dlg.querySelector(".ant-modal-title, .ant-drawer-title")?.textContent,
      );
      const inner = drawer ? ".ant-drawer-content" : ".ant-modal-content";
      const tsel = drawer ? ".ant-drawer-title" : ".ant-modal-title";
      return {
        kind: drawer ? "drawer" : "dialog",
        title: title || null,
        scope: title ? `${inner}:has(${tsel}:text-is("${quote(title)}"))` : null,
      };
    }
    if (e.closest(".ant-popover, .ant-dropdown"))
      return { kind: "popup", title: null, scope: null };
    if (e.closest("aside, .ant-layout-sider"))
      return { kind: "sidebar", title: null, scope: "aside" };
    if (e.closest("header, .ant-layout-header"))
      return { kind: "header", title: null, scope: "header" };
    if (e.closest(".ant-tabs-nav")) return { kind: "tab-nav", title: null, scope: null };
    if (e.closest("thead")) return { kind: "table-head", title: null, scope: null };
    const card = e.closest(".ant-card");
    if (card) {
      const title = clean(card.querySelector(".ant-card-head-title")?.textContent);
      return {
        kind: "card",
        title: title || null,
        scope: title
          ? `.ant-card:has(.ant-card-head-title:text-is("${quote(title)}"))`
          : null,
      };
    }
    if (e.closest("form, .ant-form")) return { kind: "form", title: null, scope: null };
    return { kind: "main", title: null, scope: null };
  };

  const out: Raw[] = [];
  const seen = new Set<Element>();
  let n = 0;
  for (const el of Array.from(rootEl.querySelectorAll(SELECTOR))) {
    if (out.length >= max) break;
    if (seen.has(el) || el.closest(SKIP)) continue;
    let target: Element = el;
    const sel = el.closest(".ant-select");
    const pick = el.closest(".ant-picker");
    if (sel && !el.matches(".ant-select")) target = sel;
    else if (pick && !el.matches(".ant-picker")) target = pick;
    if (seen.has(target)) continue;
    // an <input> hidden behind a custom checkbox/radio/switch wrapper still counts
    const probe = target.matches("input[type=checkbox],input[type=radio]")
      ? ((target.closest("label, .ant-checkbox-wrapper, .ant-radio-wrapper") as Element | null) ?? target)
      : target;
    if (!visible(probe)) continue;
    seen.add(el);
    seen.add(target);

    const h = target as HTMLElement;
    const tag = target.tagName.toLowerCase();
    const role = roleOf(target);
    const widget = target.classList.contains("ant-select")
      ? target.classList.contains("ant-select-multiple")
        ? "ant-select-multiple"
        : "ant-select"
      : target.classList.contains("ant-picker")
        ? target.classList.contains("ant-picker-range")
          ? "ant-picker-range"
          : "ant-picker"
        : target.classList.contains("ant-switch")
          ? "ant-switch"
          : target.classList.contains("ant-upload")
            ? "ant-upload"
            : target.closest(".ant-input-number")
              ? "ant-input-number"
              : null;

    const fi = target.closest(".ant-form-item");
    const flabel = fi?.querySelector(".ant-form-item-label label") ?? null;
    let label: string | null = null;
    const idAttr = target.getAttribute("id");
    if (idAttr) {
      const l = document.querySelector(`label[for="${CSS.escape(idAttr)}"]`);
      if (l) label = clean(l.getAttribute("title") ?? l.textContent);
    }
    if (!label && flabel) label = clean(flabel.getAttribute("title") ?? flabel.textContent);
    if (!label) {
      const wrap = target.closest("label");
      if (wrap) label = clean(wrap.textContent);
    }
    const labelTitle = flabel?.getAttribute("title") ?? null;
    const labelSel = flabel
      ? labelTitle
        ? `label[title="${quote(labelTitle)}"]`
        : label
          ? `label:text-is("${quote(label)}")`
          : null
      : null;

    const inputType = target.getAttribute("type");
    const input =
      target.matches("input,textarea,select")
        ? (target as HTMLInputElement)
        : (target.querySelector("input,textarea") as HTMLInputElement | null);
    const placeholder =
      target.getAttribute("placeholder") ??
      clean(target.querySelector(".ant-select-selection-placeholder")?.textContent) ??
      null;
    const icons = Array.from(target.querySelectorAll('[role="img"][aria-label]'))
      .map((i) => clean(i.getAttribute("aria-label")))
      .filter(Boolean)
      .slice(0, 3);
    const ariaLabel = target.getAttribute("aria-label");
    const isField = !!input || !!widget || role === "combobox";
    const text = isField && widget ? "" : clean(h.innerText).slice(0, 120);
    const customClasses = (typeof target.className === "string" ? target.className : "")
      .split(/\s+/)
      .filter((k) => /^[a-z][a-z0-9_-]{3,}$/i.test(k) && !/^(ant-|css-|data-v)/.test(k) && !/\d{3,}/.test(k));
    const classHint = customClasses.length
      ? (customClasses[0]!.split("__").pop() ?? "").replace(/[-_]+/g, " ").trim()
      : "";
    const name =
      ariaLabel ||
      (isField ? label || placeholder || classHint : "") ||
      text ||
      target.getAttribute("title") ||
      placeholder ||
      (isField ? "" : icons[0]) ||
      "";

    const kind = widget === "ant-select-multiple"
      ? "multiselect"
      : widget === "ant-select"
        ? "select"
        : widget === "ant-picker-range"
          ? "daterange"
          : widget === "ant-picker"
            ? "datepicker"
            : widget === "ant-switch"
              ? "switch"
              : widget === "ant-upload"
                ? "upload"
                : widget === "ant-input-number"
                  ? "number"
                  : tag === "textarea"
                    ? "textarea"
                    : tag === "select"
                      ? "select"
                      : role === "checkbox" || role === "radio"
                        ? role
                        : (inputType ?? "text");
    const controlSel =
      widget === "ant-select" || widget === "ant-select-multiple"
        ? ".ant-select"
        : widget === "ant-picker" || widget === "ant-picker-range"
          ? ".ant-picker"
          : widget === "ant-switch"
            ? ".ant-switch"
            : widget === "ant-upload"
              ? ".ant-upload"
              : tag === "textarea"
                ? "textarea"
                : tag === "input" || tag === "select"
                  ? `${tag}:not([type=hidden])`
                  : tag;

    const classes = target.className && typeof target.className === "string" ? target.className : "";
    const disabled =
      (h as HTMLButtonElement).disabled === true ||
      target.getAttribute("aria-disabled") === "true" ||
      /ant-(select|picker)-disabled|ant-btn-disabled/.test(classes);
    const checkedAttr = target.getAttribute("aria-checked") ?? target.getAttribute("aria-pressed");
    const isInteractiveTestId =
      !target.matches(
        "button,a[href],input,textarea,select,[role],.ant-select,.ant-picker,.ant-upload,th",
      );

    target.setAttribute("data-wks", prefix + n++);
    out.push({
      wks: target.getAttribute("data-wks")!,
      tag,
      role,
      name: name.slice(0, 120),
      text,
      ariaLabel,
      title: target.getAttribute("title"),
      placeholder: placeholder || null,
      nameAttr: target.getAttribute("name"),
      id: idAttr,
      testid:
        target.getAttribute("data-testid") ??
        target.getAttribute("data-test") ??
        target.getAttribute("data-cy"),
      href: target.getAttribute("href"),
      inputType,
      disabled,
      readOnly: !!input?.readOnly && widget === null,
      checked:
        input && (inputType === "checkbox" || inputType === "radio")
          ? input.checked
          : checkedAttr === null
            ? null
            : checkedAttr === "true",
      selected: target.getAttribute("aria-selected")
        ? target.getAttribute("aria-selected") === "true"
        : null,
      expanded: target.getAttribute("aria-expanded")
        ? target.getAttribute("aria-expanded") === "true"
        : null,
      widget,
      variant: classes.includes("ant-btn-primary")
        ? "primary"
        : classes.includes("ant-btn-dangerous")
          ? "danger"
          : classes.includes("ant-btn-link")
            ? "link"
            : tag === "button"
              ? "default"
              : null,
      interactive: !isInteractiveTestId,
      popup:
        !widget &&
        (target.classList.contains("ant-dropdown-trigger") ||
          ["menu", "true"].includes(target.getAttribute("aria-haspopup") ?? "")),
      customClasses: customClasses.slice(0, 3),
      icons,
      field: isField
        ? {
            kind,
            label,
            labelSel,
            required:
              !!fi?.querySelector(".ant-form-item-required") ||
              input?.required === true ||
              target.getAttribute("aria-required") === "true",
            help: clean(fi?.querySelector(".ant-form-item-extra")?.textContent) || null,
            maxLength: input?.getAttribute("maxlength") ?? null,
            controlSel,
          }
        : null,
      container: containerOf(target),
    });
  }
  return out;
}

export function structureInPage(arg: { root: string | null }): Structure {
  const rootEl: Element | null = arg.root
    ? document.querySelector(arg.root)
    : document.body;
  const empty: Structure = {
    headings: [],
    breadcrumbs: [],
    tables: [],
    alerts: [],
    accessDenied: false,
    emptyStates: 0,
  };
  if (!rootEl) return empty;
  const clean = (s: string | null | undefined) =>
    (s ?? "").replace(/\s+/g, " ").trim();
  const visible = (e: Element) => {
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden";
  };
  const uniq = (a: string[]) => a.filter((x, i) => x && a.indexOf(x) === i);
  const headings = uniq(
    Array.from(
      rootEl.querySelectorAll(
        "h1,h2,h3,h4,.ant-page-header-heading-title,.ant-card-head-title,.ant-modal-title,.ant-drawer-title,.ant-typography h1",
      ),
    )
      .filter(visible)
      .map((e) => clean(e.textContent))
      .filter((t) => t.length < 90),
  ).slice(0, 40);
  const breadcrumbs = Array.from(rootEl.querySelectorAll(".ant-breadcrumb li"))
    .filter(visible)
    .map((e) => clean(e.textContent))
    .filter(Boolean);
  const tables = Array.from(rootEl.querySelectorAll(".ant-table"))
    .filter(visible)
    .map((t) => {
      const rows = t.querySelectorAll("tbody tr.ant-table-row");
      const first = rows[0];
      const card = t.closest(".ant-card");
      const pag = t.closest(".ant-spin-container, div")?.parentElement?.querySelector(".ant-pagination") ?? t.parentElement?.querySelector(".ant-pagination") ?? null;
      return {
        headers: Array.from(t.querySelectorAll("thead th"))
          .map((h) => clean(h.textContent))
          .filter((h) => h !== undefined),
        sortable: Array.from(t.querySelectorAll("thead th.ant-table-column-has-sorters")).map((h) => clean(h.textContent)),
        rowCount: rows.length,
        empty: !!t.querySelector(".ant-empty"),
        hasSelection: !!t.querySelector("thead .ant-checkbox, thead input[type=checkbox]"),
        pagination: {
          present: !!pag,
          total: clean(pag?.querySelector(".ant-pagination-total-text")?.textContent) || null,
          pageSizeOptions: !!pag?.querySelector(".ant-pagination-options-size-changer"),
        },
        rowActions: first
          ? Array.from(first.querySelectorAll("button,[role=img][aria-label]"))
              .slice(0, 14)
              .map((a) => ({
                tag: a.tagName.toLowerCase(),
                text: clean((a as HTMLElement).innerText).slice(0, 40),
                aria: a.getAttribute("aria-label"),
                icon: a.querySelector("[role=img]")?.getAttribute("aria-label") ?? null,
                href: a.getAttribute("href"),
              }))
          : [],
        rowLinks: first
          ? Array.from(first.querySelectorAll("a[href]"))
              .map((a) => a.getAttribute("href") ?? "")
              .filter((h) => h.startsWith("/"))
              .slice(0, 5)
          : [],
        container: card ? clean(card.querySelector(".ant-card-head-title")?.textContent) || null : null,
      };
    });
  return {
    headings,
    breadcrumbs,
    tables,
    alerts: Array.from(rootEl.querySelectorAll(".ant-alert, .ant-result"))
      .filter(visible)
      .map((e) => clean(e.textContent).slice(0, 160))
      .slice(0, 6),
    accessDenied: !!rootEl.querySelector(".ant-result-403, .ant-result-404, .ant-result-500"),
    emptyStates: rootEl.querySelectorAll(".ant-empty").length,
  };
}

export const collectRaw = (
  page: Page,
  root: string | null,
  prefix: string,
  max: number,
) => page.evaluate(collectInPage, { root, prefix, max });
export const collectStructure = (page: Page, root: string | null) =>
  page.evaluate(structureInPage, { root });
