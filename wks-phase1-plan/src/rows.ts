import type { Page } from "playwright";
import type { State } from "./contracts.js";
import { fail } from "./errors.js";
import { locate } from "./locate.js";
import { elementRoot } from "./explore.js";
// Binding is a live lookup. No row key or sample row is written to knowledge.
export async function resolveRowAction(
  page: Page,
  state: State,
  tableId: string,
  actionName: string,
  rowKey: string,
) {
  const element = state.elements.find((e) => e.elementId === tableId);
  const component = state.components.find(
    (c) => c.type === "table" && c.elementId === tableId,
  );
  const template = component?.rowActionTemplates?.find(
    (t) => t.name === actionName,
  );
  if (!element || !component?.rowKeyColumn || !template || !rowKey)
    fail("POLICY_DENIED");
  const best = element.locators.find(
    (l) => l.id === element.preferredLocatorId && l.status === "VERIFIED",
  );
  if (!best) fail("POLICY_DENIED");
  const root = elementRoot(page, element),
    table = locate(root, best);
  if (
    (await table.count()) !== 1 ||
    (await table.evaluate((node) => node.localName)) !== "table"
  )
    fail("POLICY_DENIED");
  const header = table.getByRole("columnheader", {
    name: component.rowKeyColumn,
    exact: true,
  });
  if ((await header.count()) !== 1) fail("POLICY_DENIED");
  const column = await header.evaluate(
    (n) => (n as HTMLTableCellElement).cellIndex,
  );
  const cell = table.getByRole("cell", { name: rowKey, exact: true });
  if (
    (await cell.count()) !== 1 ||
    (await cell.evaluate((n) => (n as HTMLTableCellElement).cellIndex)) !==
      column
  )
    fail("POLICY_DENIED");
  const row = cell.locator("xpath=parent::tr");
  if ((await row.count()) !== 1) fail("POLICY_DENIED");
  const semantic = row.getByRole(
    template.actionRole as Parameters<Page["getByRole"]>[0],
    { name: template.name, exact: true },
  );
  if ((await semantic.count()) === 1) return semantic;
  if (!/^[A-Za-z_][\w-]*$/.test(template.name)) fail("POLICY_DENIED");
  const bound = row
    .locator('[data-action="' + template.name + '"]')
    .and(
      row.getByRole(template.actionRole as Parameters<Page["getByRole"]>[0]),
    );
  if ((await bound.count()) !== 1) fail("POLICY_DENIED");
  return bound;
}
