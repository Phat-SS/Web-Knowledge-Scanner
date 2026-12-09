import { expect, test } from "vitest";
import { fixture, credentials } from "./app.js";
import { serve } from "./fixture.js";
import { authenticate, visitProtected } from "../src/auth.js";
import { openBrowser } from "../src/browser.js";
import { capture } from "../src/capture.js";
import { crawl, initial } from "../src/discovery.js";
import { explorer, freshGraph } from "../src/explore.js";
test("T06/T07 approved remote read populates a portal beside a virtual grid", async () => {
  let reads = 0;
  const api = await serve((_req, res) => {
    reads++;
    res.setHeader("content-type", "application/json");
    res.setHeader("access-control-allow-origin", "*");
    res.end(JSON.stringify(["Active", "Pending", "Canary Person"]));
  });
  const f = await fixture((p) =>
    p === "/app/remote"
      ? `<button role="combobox" data-testid="open" aria-label="Status" aria-controls="choices" onclick="loadOptions()">Status</button>
 <div id="choices" role="listbox" aria-label="Statuses" hidden></div>
 <div role="grid" aria-label="Results" aria-rowcount="201" data-testid="grid"><div role="row"><span role="columnheader">Code</span></div>
 <div role="row" aria-rowindex="101"><span role="gridcell">VirtualRowSecret</span></div></div>
 <script>async function loadOptions(){choices.setAttribute('aria-busy','true');choices.hidden=false;
 const response=await fetch('${api.origin}/options');for(const label of await response.json()){const el=document.createElement('div');el.setAttribute('role','option');el.textContent=label;choices.append(el)}
 choices.removeAttribute('aria-busy')}</script>`
      : undefined,
  );
  credentials();
  const s = f.settings,
    c = s.config;
  try {
    await authenticate(s, "auto");
    const run = await openBrowser(s, "reuse");
    try {
      const url = f.origin + "/app/remote";
      await visitProtected(run.page, s, url);
      const base = await capture(run.page, c);
      c.discovery.exploreActions = true;
      c.discovery.actionRules = [
        {
          route: "/app/remote",
          stateId: base.state.stateId,
          strategy: "testId",
          value: "open",
          action: "click",
          intent: "open_filter",
        },
      ];
      c.security.allowedReadRequests = [
        { origin: api.origin, path: "/options", method: "GET" },
      ];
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
      expect(reads).toBe(1);
      expect(g.edges.filter((e) => e.type === "opens_dropdown")).toHaveLength(
        1,
      );
      const components = p.captures.flatMap((x) => x.state.components);
      expect(components.find((c) => c.type === "table")).toMatchObject({
        rowCount: 1,
        declaredRows: 201,
        coverage: "partial",
        reason: "virtual_rows_only",
        columns: [{ name: "Code" }],
      });
      expect(
        components.flatMap((c) => c.options ?? []).map((o) => o.label),
      ).toContain("Pending");
      expect(JSON.stringify(p.captures)).not.toMatch(
        /Canary Person|VirtualRowSecret/,
      );
    } finally {
      await run.close();
    }
  } finally {
    await api.close();
    await f.close();
  }
});
