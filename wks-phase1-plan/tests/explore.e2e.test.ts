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

test("approved sibling menus queue distinct routes and skip prior captures", async () => {
  let menuLoads = 0;
  const f = await fixture((path) =>
    path === "/app/menu"
      ? `<h1>${menuLoads++ % 2 ? "Daily" : "Weekly"} overview</h1><nav><button role="menuitem" data-testid="tasks" onclick="location.assign('/app/tasks')">Tasks</button>
           <button role="menuitem" onclick="location.assign('/app/docs')">Docs</button>
           <button role="menuitem" data-testid="alias" onclick="location.assign('/app/tasks')">Tasks shortcut</button>
           <button role="menuitem" data-testid="outside" onclick="history.pushState(null,'','/app/delete')">Outside</button></nav>`
      : undefined,
  );
  credentials();
  const s = f.settings;
  try {
    await authenticate(s, "auto");
    const run = await openBrowser(s, "reuse");
    try {
      const url = f.origin + "/app/menu";
      const destination = f.origin + "/app/tasks";
      await visitProtected(run.page, s, url);
      await ready(run.page, s.config);
      const menu = await capture(run.page, s.config);
      expect(menu.links).not.toContain(destination);
      Object.assign(s.config.discovery, {
        maxPages: 1,
        exploreActions: true,
        followDiscoveredRoutes: true,
      });
      await visitProtected(run.page, s, url);
      await ready(run.page, s.config);
      const alternate = await capture(run.page, s.config);
      expect(alternate.state.stateId).not.toBe(menu.state.stateId);
      for (const stateId of [menu.state.stateId, alternate.state.stateId]) {
        for (const [strategy, value] of [
          ["testId", "tasks"],
          ["role", "Docs"],
          ["testId", "alias"],
          ["testId", "outside"],
        ]) {
          s.config.discovery.actionRules.push({
            route: "/app/menu",
            stateId,
            strategy,
            value,
            action: "click",
            intent: "discover_route",
          });
        }
      }
      const scan = async (p: ReturnType<typeof initial>) => {
        const g = freshGraph();
        const signal = new AbortController().signal;
        await crawl(
          run,
          s,
          p,
          signal,
          () => {},
          explorer(run, s, p, g, signal, () => {}),
        );
        return g.actions;
      };
      const first = initial([url]);
      expect(await scan(first)).toBe(4);
      expect(first.issues).toContain("menu_destination_out_of_scope");
      expect(f.audit().forbidden).toBe(0);
      expect(first.queue.map((i) => i.url).sort()).toEqual([
        f.origin + "/app/docs",
        destination,
      ]);
      expect(first.captures.map((x) => x.url)).toEqual([url]);
      const second = initial([url]);
      second.completed = first.completed;
      expect(await scan(second)).toBe(0);
      expect(second.skipped).toBe(1);
      expect(second.captures.map((x) => x.url)).toEqual([first.queue[0].url]);
      const third = initial([url]);
      third.completed = second.completed;
      expect(await scan(third)).toBe(0);
      expect(third.skipped).toBe(2);
      expect(third.captures.map((x) => x.url)).toEqual([first.queue[1].url]);
    } finally {
      await run.close();
    }
  } finally {
    await f.close();
  }
});
