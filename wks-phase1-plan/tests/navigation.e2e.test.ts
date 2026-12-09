import { test, expect } from "vitest";
import { fixture, credentials } from "./app.js";
import { authenticate } from "../src/auth.js";
import { openBrowser } from "../src/browser.js";
import { initial, crawl } from "../src/discovery.js";
test("T02 real fixture MFA screen stops automatic login after one submit", async () => {
  const f = await fixture(undefined, { mfa: true });
  credentials();
  f.settings.config.auth.timeoutMs = 500;
  try {
    expect(await authenticate(f.settings, "auto")).toEqual({
      status: "failed",
      code: "AUTH_INTERACTIVE_REQUIRED",
    });
    expect(f.audit().loginCount).toBe(1);
    expect((await authenticate(f.settings, "reuse")).code).toBe(
      "AUTH_REQUIRED",
    );
  } finally {
    await f.close();
  }
});
test("T03 SPA hash and semantic queries are separate states, repeated links deduplicate", async () => {
  const f = await fixture((p) =>
    p === "/app/spa"
      ? `<a href="#/app/details">Panel</a><a href="?tab=active">Active</a>
 <script>function render(){document.title=location.hash?'Details panel':location.search?'Active tab':'Overview'}window.onhashchange=render;render();</script>`
      : undefined,
  );
  credentials();
  const s = f.settings;
  try {
    await authenticate(s, "auto");
    const r = await openBrowser(s, "reuse");
    try {
      s.config.discovery.followDiscoveredRoutes = true;
      const p = await crawl(
        r,
        s,
        initial([f.origin + "/app/spa"]),
        new AbortController().signal,
      );
      const titles = p.captures.map((x) => x.title);
      expect(titles).toContain("Details panel");
      expect(titles).toContain("Active tab");
      expect(titles).toContain("Overview");
      expect(p.done.length).toBe(new Set(p.done).size);
      expect(p.captures.length).toBe(p.done.length);
    } finally {
      await r.close();
    }
  } finally {
    await f.close();
  }
});
