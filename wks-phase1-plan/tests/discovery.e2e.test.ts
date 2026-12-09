import { test, expect } from "vitest";
import { fixture, credentials, gold } from "./app.js";
import { authenticate } from "../src/auth.js";
import { openBrowser } from "../src/browser.js";
import { initial, crawl } from "../src/discovery.js";
import { knowledgeSchema } from "../src/config.js";
test("T03/T06/T08/T09 passive scan, scoped identity, dedup and privacy", async () => {
  const f = await fixture();
  credentials();
  try {
    expect((await authenticate(f.settings, "auto")).status).toBe("verified");
    f.settings.config.discovery.followDiscoveredRoutes = true;
    const run = await openBrowser(f.settings, "reuse");
    try {
      const p = await crawl(
        run,
        f.settings,
        initial([f.origin + "/app"]),
        new AbortController().signal,
      );
      expect(p.done).toHaveLength(2);
      expect(p.captures).toHaveLength(2);
      const els = p.captures.flatMap((x) => x.state.elements);
      for (const id of gold) {
        const e = els.find((e) => e.attributes.testId === id);
        expect(e?.preferredLocatorId, id).toBeTruthy();
      }
      expect(
        els.find((e) => e.attributes.testId === "region")?.scope.frameChain,
      ).toHaveLength(1);
      expect(
        els
          .find((e) => e.text === "Duplicate")
          ?.locators.some((l) => l.status === "AMBIGUOUS"),
      ).toBe(true);
      expect(els.find((e) => e.text === "Hidden")?.visible).toBe(false);
      expect(els.find((e) => e.text === "Disabled")?.enabled).toBe(false);
      for (const x of p.captures) expect(knowledgeSchema(x.state)).toBe(true);
      expect(JSON.stringify(p.captures)).not.toMatch(
        /Fixture-(Row|Field|Password)-Secret|FixtureCookie/,
      );
      expect(f.audit().forbidden).toBe(0);
    } finally {
      await run.close();
    }
  } finally {
    await f.close();
  }
});
