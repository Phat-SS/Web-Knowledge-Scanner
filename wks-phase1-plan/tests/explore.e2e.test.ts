import { test, expect } from "vitest";
import { fixture, credentials } from "./app.js";
import { openBrowser } from "../src/browser.js";
import { authenticate, visitProtected } from "../src/auth.js";
import { capture, ready } from "../src/capture.js";
import { freshGraph, explorer } from "../src/explore.js";
import { crawl, initial } from "../src/discovery.js";
test("T04–T07/T10 verified restoration, popup, dialog, tab, portal and pagination", async () => {
  const f = await fixture();
  credentials();
  const s = f.settings,
    c = s.config;
  try {
    expect((await authenticate(s, "auto")).status).toBe("verified");
    const run = await openBrowser(s, "reuse");
    try {
      const url = c.application.seedUrls[0];
      await visitProtected(run.page, s, url);
      await ready(run.page, c);
      const base = await capture(run.page, c);
      c.discovery.exploreActions = true;
      for (const value of [
        "preview",
        "open-filter",
        "next",
        "view-tab",
        "choose",
      ])
        c.discovery.actionRules.push({
          stateId: base.state.stateId,
          route: "/app",
          strategy: "testId",
          value,
          action: "click",
          intent: "fixture",
        });
      const p = initial([url]),
        g = freshGraph(),
        signal = new AbortController().signal;
      await crawl(
        run,
        s,
        p,
        signal,
        () => {},
        explorer(run, s, p, g, signal, () => {}),
      );
      expect(g.edges.filter((e) => e.status === "observed")).toHaveLength(5);
      expect(g.edges.filter((e) => e.type === "opens_new_tab")).toHaveLength(1);
      expect(g.edges.some((e) => e.type === "opens_dialog")).toBe(true);
      expect(g.edges.some((e) => e.type === "opens_dropdown")).toBe(true);
      expect(new Set(p.captures.map((x) => x.state.stateId)).size).toBe(6);
      expect(g.pagination).toBe(1);
      expect(f.audit().forbidden).toBe(0);
      expect((await capture(run.page, c)).state.fingerprint).toBe(
        base.state.fingerprint,
      );
    } finally {
      await run.close();
    }
  } finally {
    await f.close();
  }
});
