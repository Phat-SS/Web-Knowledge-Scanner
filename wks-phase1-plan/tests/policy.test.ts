import { expect, test } from "vitest";
import { loadConfig } from "../src/config.js";
import { routeUrl } from "../src/policy.js";
test("route boundaries and semantic URL keys", async () => {
  const { config: c } = await loadConfig("config/scanner.example.yaml");
  const base = c.application.seedUrls[0];
  for (const bad of [
    "/customers2",
    "https://outside.test/customers",
    "/customers?token=secret",
    "/customers/%2fsecret",
    "/customers?unknown=a",
    "javascript:alert(1)",
  ])
    expect(routeUrl(c, bad, base)).toBeNull();
  expect(routeUrl(c, "?status=open&utm_source=fixture#tab", base)).toBe(
    base + "?status=open#tab",
  );
});
