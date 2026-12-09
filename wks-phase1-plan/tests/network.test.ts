import type { BrowserContext, Route } from "playwright";
import { expect, test, vi } from "vitest";
import { hash, loadConfig } from "../src/config.js";
import { guard } from "../src/network.js";

test("request_failed identifies the originating page and logs only safe request metadata", async () => {
  const { config } = await loadConfig("config/scanner.example.yaml");
  const origin = config.application.allowedOrigins[0];
  const page = origin + "/reports#private-fragment";
  const url = origin + "/customers/private-record?key=private-query";
  let currentPage = page;
  let dispatch!: (route: Route) => Promise<void>;
  const ctx = {
    routeWebSocket: vi.fn(),
    route: (_pattern: string, handler: typeof dispatch) => { dispatch = handler; },
  };
  const issues = new Set<string>();
  await guard(ctx as unknown as BrowserContext, config, false, issues, () => true, "test-run");
  const request = {
    url: () => url,
    method: () => "GET",
    resourceType: () => "xhr",
    isNavigationRequest: () => false,
    frame: () => ({ page: () => ({ url: () => currentPage }) }),
  };
  const route = {
    request: () => request,
    fetch: async () => {
      currentPage = origin + "/elsewhere";
      throw new Error("ECONNRESET private-message\nAuthorization: Bearer private-header");
    },
    abort: vi.fn().mockResolvedValue(undefined),
  };
  const output = vi.spyOn(process.stderr, "write").mockReturnValue(true);
  try {
    await dispatch(route as unknown as Route);
    const lines = output.mock.calls.map(([line]) => String(line)).join("");
    expect(lines).not.toContain("private-");
    expect(JSON.parse(lines)).toMatchObject({
      event: "request_failed", runId: "test-run",
      page: origin + "/reports", pageId: "p-" + hash(page),
      method: "GET", resourceType: "xhr", request: origin + "/customers/[redacted]",
      reason: "ECONNRESET", stage: "fetch",
    });
    expect(issues.has("request_failed")).toBe(true);
    expect(route.abort).toHaveBeenCalledWith("blockedbyclient");
  } finally {
    output.mockRestore();
  }
});
