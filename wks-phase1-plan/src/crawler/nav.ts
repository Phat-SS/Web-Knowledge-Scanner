import type { Page } from "playwright";
import { SessionExpired } from "./auth.js";
import { type Ctx, settle } from "./capture.js";
import type { NavItem } from "./state.js";
import { pathAllowed } from "./util.js";

export type { NavItem };

interface MenuRow {
  label: string;
  index: number;
  depth: number;
  expandable: boolean;
  occurrence: number;
}

const listMenu = (page: Page) =>
  page.evaluate(() => {
    const rows: MenuRow[] = [];
    const seen = new Map<string, number>();
    const all = Array.from(document.querySelectorAll("aside [role=menuitem]"));
    all.forEach((e, index) => {
      const r = e.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const copy = e.cloneNode(true) as Element;
      copy.querySelectorAll("ul, .ant-menu-sub").forEach((x) => x.remove());
      const label = (copy.textContent ?? "").replace(/\s+/g, " ").trim();
      if (!label) return;
      const n = (seen.get(label) ?? 0) + 1;
      seen.set(label, n);
      let depth = 0;
      for (let p = e.parentElement; p; p = p.parentElement)
        if (p.classList.contains("ant-menu-sub")) depth++;
      rows.push({
        label,
        index,
        depth,
        expandable:
          e.hasAttribute("aria-expanded") ||
          e.classList.contains("ant-menu-submenu") ||
          !!e.querySelector(":scope > .ant-menu-sub, :scope > .ant-menu-submenu-title") ||
          !!e.querySelector(".ant-menu-submenu-arrow"),
        occurrence: n,
      });
    });
    return rows;
  });

/**
 * Clicks every sidebar menu item (read-only navigation) and records where each one leads.
 * SPA menus often have no href, so clicking is the only way to learn the route.
 */
export async function discoverNavigation(
  page: Page,
  c: Ctx,
  startUrl: string,
): Promise<NavItem[]> {
  const items: NavItem[] = [];
  const done = new Set<string>();
  const parents: string[] = [];
  for (let round = 0; round < 120; round++) {
    await c.auth.guard(page);
    const rows: MenuRow[] = await listMenu(page);
    const next = rows.find((r) => !done.has(`${r.label}#${r.occurrence}`));
    if (!next) break;
    done.add(`${next.label}#${next.occurrence}`);
    while (parents.length > next.depth) parents.pop();
    const loc = page.locator("aside [role=menuitem]").nth(next.index);
    const before = page.url();
    const popup = page.context().waitForEvent("page", { timeout: 900 }).catch(() => null);
    try {
      await loc.click({ timeout: 4000, position: { x: 12, y: 12 } });
    } catch {
      items.push({ label: next.label, parents: [...parents], expandable: next.expandable, url: null, allowed: false });
      continue;
    }
    const tab = await popup;
    await page.waitForTimeout(250);
    await settle(page, c.cfg);
    await c.auth.guard(page);
    const after = page.url();
    items.push({
      label: next.label,
      parents: [...parents],
      expandable: next.expandable,
      // an item that does not move us is the page we are already on
      url: next.expandable && after === before ? null : after,
      allowed: !(next.expandable && after === before) && pathAllowed(new URL(after).pathname, c.cfg),
      ...(tab ? { newTab: tab.url() } : {}),
    });
    if (next.expandable) parents[next.depth] = next.label;
  }
  // return to a known page so the caller continues from a clean state
  await page.goto(startUrl, { waitUntil: "domcontentloaded" }).catch(() => {});
  if (await c.auth.loggedOut(page)) throw new SessionExpired();
  return items;
}
