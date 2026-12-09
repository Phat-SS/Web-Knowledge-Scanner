import type { Page } from "playwright";
import type { ElementInfo } from "./contracts.js";
import {
  openKnowledge as readBundle,
  findElements as search,
  type Bundle,
} from "./knowledge.js";
import { elementRoot } from "./explore.js";
import { locate } from "./locate.js";
import { inspectNode } from "./extract.js";
import { clean } from "./policy.js";
import { fail } from "./errors.js";
export { resolveRowAction } from "./rows.js";
export { ScannerService } from "./service.js";
export { validateBundle, findElements, diff } from "./knowledge.js";
export type { Bundle } from "./knowledge.js";
export type {
  Config,
  State,
  Candidate,
  ElementInfo,
  Selector,
  Edge,
} from "./contracts.js";
export { ScannerError } from "./errors.js";
export const getPage = (kb: Bundle, id: string) =>
  kb.pages.find((p) => p.pageId === id);
export const getState = (kb: Bundle, id: string) =>
  kb.states.find((s) => s.stateId === id);
export const getTransitions = (kb: Bundle, id: string) =>
  kb.transitions.edges.filter((e) => e.fromStateId === id);
export async function resolveLocator(page: Page, e: ElementInfo) {
  const best = e.locators.find(
    (l) =>
      l.id === e.preferredLocatorId &&
      l.status === "VERIFIED" &&
      l.identityMatch &&
      l.count === 1,
  );
  if (!best) fail("POLICY_DENIED");
  const root = elementRoot(page, e),
    locator = locate(root, best);
  if ((await locator.count()) !== 1) fail("POLICY_DENIED");
  const live = await locator.evaluate(inspectNode);
  if (
    live.tag !== e.attributes.tag ||
    live.role !== e.role ||
    (clean(live.name) !== e.accessibleName &&
      clean(live.name) !== e.semanticName)
  )
    fail("POLICY_DENIED");
  for (const k of ["testId", "name", "type", "label"])
    if (e.attributes[k] !== undefined && e.attributes[k] !== live.attributes[k])
      fail("POLICY_DENIED");
  return locator;
}

export async function openKnowledge(directory: string) {
  const b = await readBundle(directory);
  return Object.assign(b, {
    findElements: (query: Parameters<typeof search>[1]) => search(b, query),
    getPage: (id: string) => getPage(b, id),
    getState: (id: string) => getState(b, id),
    getTransitions: (id: string) => getTransitions(b, id),
  });
}
