import { publicControls } from "./public-control.mjs";
import { verify } from "../dist/capture.js";
import { inspectNode } from "../dist/extract.js";
import { clean } from "../dist/policy.js";
const safe = (v) =>
  clean(v)?.replace(/\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/gi, "") || "";
const stable = (v) =>
  typeof v === "string" &&
  /^[a-zA-Z][a-zA-Z_.-]{1,60}$/.test(v) &&
  !/^rc-|^react-/.test(v);
export async function inspect(p) {
  const scope =
    ":is(main,[role=main],.ant-layout-content,.ant-modal,.ant-drawer,.ant-popover,.ant-dropdown,.ant-select-dropdown)";
  const controls =
    "button,a[href],input:not([type=hidden]),textarea,select,table,[role=tab],[role=switch],[role=combobox],[role=button],[role=radio],[role=checkbox],[role=dialog],.ant-select-selector,.ant-picker,.ant-pagination,.ant-form-item-label,h1,h2,h3,h4";
  const handles = await p
    .locator(scope + " :is(" + controls + "):visible")
    .elementHandles();
  const elements = [],
    issues = new Set();
  try {
    for (let i = 0; i < Math.min(handles.length, 400); i += 8) {
      elements.push(
        ...(await Promise.all(
          handles.slice(i, i + 8).map(async (h) => {
            try {
              const n = await h.evaluate(inspectNode);
              const a = n.attributes;
              const flags = await h.evaluate((e) => ({
                required:
                  !!e
                    .closest(".ant-form-item")
                    ?.querySelector(".ant-form-item-required") ||
                  e.matches(":required,[aria-required=true]"),
                disabled:
                  e.matches(":disabled,[aria-disabled=true]") ||
                  !!e.closest(".ant-select-disabled,.ant-picker-disabled"),
                overlay: !!e.closest(
                  ".ant-modal,.ant-drawer,.ant-popover,.ant-dropdown,.ant-select-dropdown",
                ),
                kind: e.matches(".ant-select-selector")
                  ? "dropdown"
                  : e.matches(".ant-picker")
                    ? "date"
                    : e.matches(".ant-pagination")
                      ? "pagination"
                      : null,
                maxLength: e.getAttribute("maxlength"),
                field: e
                  .closest(".ant-form-item")
                  ?.querySelector(".ant-form-item-label label")
                  ?.textContent?.trim(),
              }));
              flags.field = n.row ? "" : safe(flags.field);
              const name = n.row
                ? ""
                : safe(n.formLabel || n.label || n.name || n.ariaName);
              const out = {
                tag: n.tag,
                role: n.role,
                name,
                ...flags,
                type: safe(a.type),
                placeholder: safe(a.placeholder),
                selected: a["aria-selected"],
                checked: a.checked,
                readOnly: a.readOnly,
              };
              if (n.tag === "table")
                Object.assign(out, {
                  columns: n.columns.map((col) => ({
                    ...col,
                    name: safe(col.name),
                  })),
                  rowCount: n.rowCount,
                  totalRows: n.totalRows,
                });
              if (n.row)
                return {
                  tag: n.tag,
                  role: n.role,
                  rowScoped: true,
                  disabled: flags.disabled,
                };
              const candidates = [];
              if (stable(a.testId))
                candidates.push({ strategy: "testId", value: a.testId });
              for (const k of ["id", "name"])
                if (stable(a[k]))
                  candidates.push({
                    strategy: "css",
                    value: n.tag + "[" + k + '="' + a[k] + '"]',
                  });
              if (n.role && safe(n.name))
                candidates.push({
                  strategy: "role",
                  role: n.role,
                  name: safe(n.name),
                  exact: true,
                });
              if (safe(n.label))
                candidates.push({ strategy: "label", value: safe(n.label) });
              if (out.placeholder)
                candidates.push({
                  strategy: "placeholder",
                  value: out.placeholder,
                });
              if (flags.field && /^[a-zA-Z &()/-]{1,65}$/.test(flags.field)) {
                const leaf =
                  flags.kind === "dropdown"
                    ? ".ant-select-selector"
                    : n.tag === "div"
                      ? ".ant-form-item-label"
                      : n.role === "combobox"
                        ? "input[role=combobox]"
                        : n.tag;
                for (const prefix of [
                  ".ant-form-item:has(.ant-form-item-label:has-text(",
                  ".ant-modal .ant-form-item:has(.ant-form-item-label:has-text(",
                  ".ant-drawer .ant-form-item:has(.ant-form-item-label:has-text(",
                ]) {
                  candidates.push({
                    strategy: "css",
                    value: prefix + JSON.stringify(flags.field) + ")) " + leaf,
                  });
                }
                candidates.push({
                  strategy: "css",
                  value:
                    ".ant-form-item:has(.ant-form-item-label label:text-is(" +
                    JSON.stringify(flags.field) +
                    ")) " +
                    leaf,
                });
              }
              for (const value of n.structuralSelectors.filter(
                (v) => safe(v) && !/[0-9]{4}/.test(v),
              ))
                candidates.push({ strategy: "css", value });
              if (safe(n.text))
                candidates.push({ strategy: "text", value: safe(n.text) });
              for (const sel of candidates) {
                const loc = await verify(p, sel, h);
                if (loc.identityMatch) {
                  out.locator = loc;
                  break;
                }
              }
              return out;
            } catch {
              issues.add("changed");
              return null;
            }
          }),
        )),
      );
    }
  } finally {
    await Promise.all(handles.map((h) => h.dispose().catch(() => {})));
  }
  if (handles.length > 400) issues.add("element_cap");
  if (!elements.filter(Boolean).length) issues.add("no_content");
  if (elements.some((e) => e && !e.locator)) issues.add("unresolved");
  return {
    state: {
      observedAt: new Date().toISOString(),
      elements: publicControls(elements.filter(Boolean)),
    },
    issues: [...issues],
  };
}
