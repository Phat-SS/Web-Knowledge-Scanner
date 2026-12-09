import type { Frame, FrameLocator, Locator, Page } from "playwright";
import type { Selector } from "./contracts.js";
import { fail } from "./errors.js";
export type Root = Frame | Page | FrameLocator | Locator;
export function locate(root: Root, s: Selector): Locator {
  if (s.strategy === "role" && s.role && s.name !== undefined && s.exact)
    return root.getByRole(s.role as Parameters<Page["getByRole"]>[0], {
      name: s.name,
      exact: true,
    });
  if (!s.value) return fail("POLICY_DENIED");
  switch (s.strategy) {
    case "testId":
      return root.getByTestId(s.value);
    case "label":
      return root.getByLabel(s.value, { exact: true });
    case "placeholder":
      return root.getByPlaceholder(s.value, { exact: true });
    case "text":
      return root.getByText(s.value, { exact: true });
    case "css":
    case "xpath":
      if (s.value.includes(">>")) fail("POLICY_DENIED");
      return root.locator(s.strategy + "=" + s.value);
    default:
      return fail("POLICY_DENIED");
  }
}
