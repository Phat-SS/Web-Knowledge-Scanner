import type { Locator, Page } from "playwright";
import type { Raw } from "./extract.js";

export type Stability = "high" | "medium" | "low";
export interface Candidate {
  strategy: string;
  stability: Stability;
  scope?: string;
  css?: string;
  role?: string;
  name?: string;
  exact?: boolean;
  placeholder?: string;
  label?: string;
  /** ready-to-paste Playwright expression, relative to `page`. */
  code: string;
  count?: number;
  verified?: boolean;
}
export interface LocatorInfo {
  preferred: Candidate | null;
  alternatives: Candidate[];
  /** Only set when nothing unique was found: best selector + index (flaky, last resort). */
  positional?: { candidate: Candidate; nth: number; of: number };
  tried: number;
}

/** React/antd/MUI generated ids change between renders and builds. */
const UNSTABLE_ID =
  /^(rc[-_]|:r[\w]*:|react-|headlessui|radix|mui-|ember\d|ng-|__|\d+$|.*[0-9a-f]{8}-[0-9a-f]{4}-)/i;
export const unstableId = (id: string) =>
  UNSTABLE_ID.test(id) || /\d{4,}/.test(id) || /^rc_select_\d+/.test(id);

const q = (s: string) => JSON.stringify(s);
const cssAttr = (s: string) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
const scopeCode = (scope?: string) =>
  scope ? `page.locator(${q(scope)})` : "page";

const css = (
  strategy: string,
  stability: Stability,
  selector: string,
  scope?: string,
): Candidate => ({
  strategy,
  stability,
  css: selector,
  scope,
  code: scope
    ? `${scopeCode(scope)}.locator(${q(selector)})`
    : `page.locator(${q(selector)})`,
});
const role = (
  strategy: string,
  stability: Stability,
  r: string,
  name: string,
  exact: boolean,
  scope?: string,
): Candidate => ({
  strategy,
  stability,
  role: r,
  name,
  exact,
  scope,
  code: `${scopeCode(scope)}.getByRole(${q(r)}, { name: ${q(name)}${exact ? ", exact: true" : ""} })`,
});

/** Data-driven or counter-like text must not become a locator key. */
export const volatileText = (s: string) =>
  /\d/.test(s) && !/^(step|page|tab|level|option)\s?\d+$/i.test(s);

export function candidatesFor(r: Raw): Candidate[] {
  const out: Candidate[] = [];
  const scope = r.container.scope ?? undefined;
  const dataDriven = volatileText(r.name) || volatileText(r.text);
  if (r.testid)
    out.push(css("testid", "high", `[data-testid="${cssAttr(r.testid)}"]`));
  if (r.id && !unstableId(r.id))
    out.push(css("id", "high", `[id="${cssAttr(r.id)}"]`));
  if (r.nameAttr && /^(input|select|textarea|button)$/.test(r.tag))
    out.push(css("name-attr", "high", `${r.tag}[name="${cssAttr(r.nameAttr)}"]`));
  if (r.ariaLabel && !dataDriven)
    out.push(css("aria-label", "high", `[aria-label="${cssAttr(r.ariaLabel)}"]`));
  if (r.field?.labelSel) {
    const item = `.ant-form-item:has(${r.field.labelSel}) ${r.field.controlSel}`;
    out.push(css("form-item", "high", item, scope));
  }
  if (r.placeholder && r.field && !r.widget)
    out.push({
      strategy: "placeholder",
      stability: "medium",
      placeholder: r.placeholder,
      code: `page.getByPlaceholder(${q(r.placeholder)}, { exact: true })`,
    });
  if (r.field?.label && !r.widget)
    out.push({
      strategy: "label",
      stability: "medium",
      label: r.field.label,
      code: `page.getByLabel(${q(r.field.label)}, { exact: true })`,
    });
  const label = r.text || r.name;
  if (label && r.role !== "generic" && !r.field) {
    const st: Stability = dataDriven ? "low" : "high";
    if (!r.icons.length) out.push(role("role-name", st, r.role, label, true));
    else {
      out.push(role("role-name-full", st, r.role, `${r.icons.join(" ")} ${label}`.trim(), true));
      out.push(role("role-name-contains", dataDriven ? "low" : "medium", r.role, label, false));
    }
    if (scope) out.push(role("scoped-role-name", dataDriven ? "low" : "medium", r.role, label, false, scope));
    const tagSel = r.role !== "generic" && r.tag !== "a" ? `[role="${r.role}"],${r.tag}` : r.tag;
    for (const base of tagSel.split(",").filter((x, i, a) => a.indexOf(x) === i)) {
      out.push(css("text-in", dataDriven ? "low" : "medium", `${base}:has(:text-is(${q(label)}))`, scope));
      out.push(css("text-is", dataDriven ? "low" : "medium", `${base}:text-is(${q(label)})`, scope));
    }
  }
  if (r.widget && r.field) {
    const w = r.field.controlSel;
    if (r.placeholder)
      out.push(css("widget-placeholder", "medium", `${w}:has(.ant-select-selection-placeholder:text-is(${q(r.placeholder)}))`, scope));
    for (const k of r.customClasses)
      out.push(css("widget-class", "medium", `${w}.${k}`, scope));
  }
  if (r.role === "columnheader" && r.name)
    out.push(role("role-name", "high", "columnheader", r.name, false));
  if (r.field && !r.field.labelSel && r.name && !r.placeholder && !r.widget)
    out.push(role("role-name", "medium", r.role, r.name, true));
  // last resort: structural, only usable together with its index (flagged POSITIONAL, never "high")
  const fb = r.field?.controlSel ?? (r.role !== "generic" ? `[role="${r.role}"],${r.tag}` : r.tag);
  out.push(css("fallback-structural", "low", fb, scope));
  return out;
}

export function toLocator(page: Page, c: Candidate): Locator {
  const base = c.scope ? page.locator(c.scope) : page;
  if (c.css) return base.locator(c.css);
  if (c.role)
    return base.getByRole(c.role as Parameters<Page["getByRole"]>[0], {
      name: c.name,
      exact: c.exact,
    });
  if (c.placeholder) return page.getByPlaceholder(c.placeholder, { exact: true });
  return page.getByLabel(c.label!, { exact: true });
}

const MAX_TRIES = 12;
/** A candidate is VERIFIED only when it matches exactly one node and that node is the observed element. */
export async function resolveLocator(page: Page, r: Raw): Promise<LocatorInfo> {
  const list = candidatesFor(r);
  const verified: Candidate[] = [];
  let ambiguous: Candidate | undefined;
  let tried = 0;
  for (const c of list) {
    if (verified.length >= 3 || tried >= MAX_TRIES) break;
    tried++;
    try {
      const loc = toLocator(page, c);
      const count = await loc.count();
      c.count = count;
      if (count === 1) {
        const same = await loc
          .evaluate((el, id) => el.getAttribute("data-wks") === id, r.wks)
          .catch(() => false);
        c.verified = same;
        if (same) verified.push(c);
      } else if (count > 1 && (!ambiguous || (ambiguous.stability === "low" && c.stability !== "low"))) {
        ambiguous = c;
      }
    } catch {
      c.count = -1; // selector not accepted by the engine
    }
  }
  const info: LocatorInfo = {
    preferred: verified[0] ?? null,
    alternatives: verified.slice(1),
    tried,
  };
  if (!info.preferred && ambiguous) {
    const all = await toLocator(page, ambiguous)
      .evaluateAll(
        (els, id) => els.findIndex((e) => e.getAttribute("data-wks") === id),
        r.wks,
      )
      .catch(() => -1);
    if (all >= 0)
      info.positional = { candidate: ambiguous, nth: all, of: ambiguous.count ?? 0 };
  }
  return info;
}
