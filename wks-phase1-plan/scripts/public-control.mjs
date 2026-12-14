import { clean } from "../dist/policy.js";

// Outside tables, card links and headings may still display record titles.
export function publicControl(e) {
  if (!e || e.rowScoped) return e;
  if (
    (e.tag === "a" || e.role === "link") &&
    !/^(?:create|add|new|quick setup|request|back|cancel|next|previous|view all|settings|details|overview|history|vehicles|change log|templates|dashboard|home|edit|filter|search|[1-9]\d?)$/i.test(
      e.name,
    )
  ) {
    return { tag: e.tag, role: e.role, rowScoped: true, disabled: e.disabled };
  }
  if (
    /^h[1-6]$/.test(e.tag) ||
    (e.name && !clean(e.name)) ||
    /[0-9]{5,}|https?:\/\//i.test(e.name)
  ) {
    e.name = "";
    if (e.locator?.strategy !== "css" && e.locator?.strategy !== "testId")
      delete e.locator;
  }
  if (
    e.locator &&
    [e.locator.name, e.locator.value].some(
      (v) => v && (!clean(v) || /@|https?:\/\/|[0-9]{5,}/i.test(v)),
    )
  )
    delete e.locator;
  return e;
}

export function publicControls(elements) {
  // Large checkbox lists are record choices. Keep the count and state, never the names.
  const dynamic = elements.filter((e) => e.role === "checkbox").length > 10;
  return elements.map((e) =>
    dynamic && e.role === "checkbox"
      ? { tag: e.tag, role: e.role, disabled: e.disabled, rowScoped: true }
      : publicControl(e),
  );
}
