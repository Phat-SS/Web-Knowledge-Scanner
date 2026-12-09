import { resolveRowAction } from "../src/rows.js";
import { resolveLocator } from "../src/index.js";
import { test, expect } from "vitest";
import { fixture, credentials } from "./app.js";
import { openBrowser } from "../src/browser.js";
import { authenticate, visitProtected } from "../src/auth.js";
import { capture, ready } from "../src/capture.js";
import { crawl, initial } from "../src/discovery.js";
import { explorer, freshGraph } from "../src/explore.js";
test("T06/T07/T08 virtual remote options, capped scroll, table reorder/empty and unstable ID", async () => {
  const f = await fixture((p) =>
    p === "/app/virtual"
      ? `<h1>Orders</h1>
 <div data-testid="primary-panel"><span role="img"></span></div>
 <div data-testid="secondary-panel"><span role="img"></span></div>
 <div data-testid="options" role="listbox" style="height:20px;overflow:auto" onscroll="option.textContent='Archived'"><div style="height:100px"><span id="option" role="option">Active</span></div></div>
 <table data-testid="rows" data-row-key-column="Code"><thead><tr><th aria-sort="none">Code</th></tr></thead><tbody>
 <tr><td>private row A</td><td><button data-action="edit">Edit</button></td></tr><tr><td>private row B</td><td><button data-action="edit">Edit</button></td></tr></tbody></table>
 <button id="field-123456">Refresh</button>`
      : undefined,
  );
  credentials();
  const s = f.settings,
    c = s.config;
  try {
    await authenticate(s, "auto");
    const r = await openBrowser(s, "reuse");
    try {
      const url = f.origin + "/app/virtual";
      await visitProtected(r.page, s, url);
      const base = await capture(r.page, c);
      const icons = base.state.elements.filter((el) => el.role === "img");
      expect(icons).toHaveLength(2);
      expect(icons.map((el) => el.locators.find((l) => l.identityMatch)?.value).sort()).toEqual([
        '[data-testid="primary-panel"] span',
        '[data-testid="secondary-panel"] span',
      ]);
      const repeated = base.state.elements.filter(
        (element) => element.role === "button" && element.attributes.snapshotIdentityOnly,
      );
      expect(repeated).toHaveLength(2);
      expect(new Set(repeated.map((element) => element.elementId)).size).toBe(2);
      expect(new Set(repeated.map((element) => element.attributes.legacyElementKey)).size).toBe(1);
      expect(repeated.every((element) => element.preferredLocatorId === null)).toBe(true);
      const tableId = base.state.components.find(
        (component) => component.type === "table",
      )!.elementId;
      const action = await resolveRowAction(
        r.page,
        base.state,
        tableId,
        "edit",
        "private row A",
      );
      expect(await action.getAttribute("data-action")).toBe("edit");
      await expect(
        resolveRowAction(r.page, base.state, tableId, "edit", "unknown"),
      ).rejects.toThrow("POLICY_DENIED");
      await r.page
        .locator("tbody")
        .evaluate((el) => el.prepend(el.lastElementChild!));
      const reordered = await capture(r.page, c);
      expect(reordered.state.stateId).toBe(base.state.stateId);
      await r.page
        .locator("[id^=field]")
        .evaluate((el) => (el.id = "field-987654"));
      const changedId = await capture(r.page, c);
      expect(changedId.state.stateId).toBe(base.state.stateId);
      await r.page.locator("tbody").evaluate((el) => el.replaceChildren());
      const empty = await capture(r.page, c);
      expect(
        empty.state.components.find((x) => x.type === "table")?.rowCount,
      ).toBe(0);
      const table = base.state.components.find((x) => x.type === "table");
      expect(table?.columns).toEqual([{ name: "Code", sortable: true }]);
      expect(table?.rowActionTemplates?.[0].status).toBe("UNVERIFIED");
      expect(JSON.stringify(base)).not.toContain("private row");
      c.discovery.exploreActions = true;
      c.discovery.maxScrolls = 1;
      c.discovery.actionRules = [
        {
          route: "/app/virtual",
          stateId: base.state.stateId,
          strategy: "testId",
          value: "options",
          action: "scroll",
          intent: "inspect_options",
        },
      ];
      const p = initial([url]),
        g = freshGraph(),
        signal = new AbortController().signal;
      await crawl(
        r,
        s,
        p,
        signal,
        () => {},
        explorer(r, s, p, g, signal, () => {}),
      );
      expect(g.scrolls).toBe(1);
      expect(
        p.captures
          .flatMap((x) => x.state.components.flatMap((c) => c.options ?? []))
          .map((o) => o.label),
      ).toContain("Archived");
      expect(p.issues).toContain("remote_options_not_exhaustive");
    } finally {
      await r.close();
    }
  } finally {
    await f.close();
  }
});
test("T01/T02/T15 dedicated persistent profile with scoped sessionStorage, interactive challenge and bounded readiness", async () => {
  const f = await fixture((p) =>
    p === "/app/slow" ? '<div aria-busy="true"></div>' : undefined,
  );
  credentials();
  const s = f.settings,
    c = s.config;
  try {
    c.auth.storage = "persistent_profile";
    c.auth.sessionStorageKeys = ["workspace"];
    expect((await authenticate(s, "auto")).status).toBe("verified");
    const r = await openBrowser(s, "reuse");
    try {
      await visitProtected(r.page, s, c.auth.checkUrl);
      await r.page.evaluate(() => {
        sessionStorage.setItem("workspace", "fixture-session");
        sessionStorage.setItem("other", "omit");
      });
      await r.save();
    } finally {
      await r.close();
    }
    const again = await openBrowser(s, "reuse");
    try {
      await visitProtected(again.page, s, c.auth.checkUrl);
      expect(
        await again.page.evaluate(() => [
          sessionStorage.getItem("workspace"),
          sessionStorage.getItem("other"),
        ]),
      ).toEqual(["fixture-session", null]);
      await visitProtected(again.page, s, f.origin + "/app/forward");
      expect(again.page.url()).toBe(f.origin + "/app/details");
      await visitProtected(again.page, s, f.origin + "/app/slow");
      c.browser.timeoutMs = 400;
      await expect(ready(again.page, c)).rejects.toThrow();
    } finally {
      await again.close();
    }
    c.auth.emailSelector = { strategy: "testId", value: "interactive-only" };
    expect((await authenticate(s, "auto")).code).toBe(
      "AUTH_INTERACTIVE_REQUIRED",
    );
  } finally {
    await f.close();
  }
});
test("ARIA div tabs, menuitems, icon buttons, title controls and Ant form labels verify cleanly", async () => {
  const f = await fixture((p) =>
    p === "/app/antd"
      ? `<h1>Workspace</h1>
  <aside><ul role="menu"><li role="menuitem"><span role="img"></span><span>Dashboard</span></li><li role="menuitem"><span role="img"></span><span>Campaigns</span></li></ul></aside>
  <div role="tablist"><div role="tab" aria-selected="true">Board</div><div role="tab" aria-selected="false">List</div></div>
  <button type="button"><span role="img" aria-label="plus"></span><span>New weight set</span></button>
  <div class="ant-form-item"><div class="ant-form-item-label"><label>Campaign Name</label></div><div class="ant-form-item-control"><input type="text"></div></div>
  <ul><li title="Next Page" aria-disabled="false">Next</li></ul>
  <button type="button">Same</button><button type="button">Same</button>`
      : undefined,
  );
  credentials();
  const s = f.settings,
    c = s.config;
  try {
    await authenticate(s, "auto");
    const r = await openBrowser(s, "reuse");
    try {
      await visitProtected(r.page, s, f.origin + "/app/antd");
      const cap = await capture(r.page, c);
      const els = cap.state.elements;
      const boardTab = els.find(
        (e) => e.role === "tab" && e.semanticName === "Board",
      );
      expect(boardTab?.preferredLocatorId).toBeTruthy();
      expect(await (await resolveLocator(r.page, boardTab!)).textContent()).toBe("Board");

      const menuItem = els.find(
        (e) => e.role === "menuitem" && e.semanticName === "Campaigns",
      );
      expect(menuItem?.preferredLocatorId).toBeTruthy();
      const scopedIcons = els.filter(e => e.role === "img" && e.scope.containerChain.length);
      expect(scopedIcons.length).toBeGreaterThanOrEqual(2);
      expect(new Set(scopedIcons.map(e => e.elementId)).size).toBe(scopedIcons.length);
      for (const icon of scopedIcons) {
        expect(await (await resolveLocator(r.page, icon)).count()).toBe(1);
      }
      expect(await (await resolveLocator(r.page, menuItem!)).textContent()).toBe("Campaigns");

      const iconBtn = els.find(
        (e) => e.role === "button" && e.text === "New weight set",
      );
      expect(iconBtn?.preferredLocatorId).toBeTruthy();
      expect(await (await resolveLocator(r.page, iconBtn!)).textContent()).toBe("New weight set");

      const formInput = els.find(
        (e) => e.role === "textbox" && e.semanticName === "Campaign Name",
      );
      expect(formInput?.preferredLocatorId).toBeTruthy();
      expect(await (await resolveLocator(r.page, formInput!)).evaluate((n) => n.localName)).toBe("input");

      const nextPage = els.find((e) => e.attributes.title === "Next Page");
      expect(nextPage?.preferredLocatorId).toBeTruthy();
      expect(nextPage?.locators.some((l) => l.strategy === "role")).toBe(false);
      expect(await (await resolveLocator(r.page, nextPage!)).getAttribute("title")).toBe("Next Page");

      const dupes = els.filter((e) => e.text === "Same");
      expect(dupes).toHaveLength(2);
      expect(dupes.every((e) => e.preferredLocatorId === null)).toBe(true);
    } finally {
      await r.close();
    }
  } finally {
    await f.close();
  }
});
