import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CrawlerConfig } from "../src/crawler/config.js";
import { runScan } from "../src/crawler/run.js";
import { serve } from "./fixture.js";

const EMAIL = "qa@example.test";
const PASS = "Crawler-Test-Pass-1";

/** Minimal Ant-Design-like CRM: 2-step login, sidebar SPA menu, tabs, select, modal, table, record pages. */
async function crm(opts: { expireAfterDocs?: number } = {}) {
  const sessions = new Set<string>();
  let docs = 0,
    logins = 0,
    rejected = 0,
    mutations = 0,
    forbidden = 0,
    expiredOnce = false;
  const app = await serve(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://x");
    const sid = /sid=([^;]+)/.exec(req.headers.cookie ?? "")?.[1];
    const authed = !!sid && sessions.has(sid) && /(^|; )org=1/.test(req.headers.cookie ?? "");
    const html = (body: string, status = 200) => {
      res.statusCode = status;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(body);
    };
    if (url.pathname.startsWith("/danger")) {
      forbidden++;
      return html("danger");
    }
    if (url.pathname === "/api/login") {
      let data = "";
      for await (const chunk of req) data += chunk;
      const { email, password } = JSON.parse(data) as { email: string; password: string };
      if (email !== EMAIL || password !== PASS) {
        rejected++;
        res.statusCode = 401;
        return res.end("{}");
      }
      logins++;
      const id = `s${logins}-${Math.random().toString(36).slice(2)}`;
      sessions.add(id);
      res.setHeader("Set-Cookie", `sid=${id}; Path=/; HttpOnly`);
      return res.end("{}");
    }
    if (url.pathname === "/api/mutate") {
      mutations++;
      return res.end("{}");
    }
    if (url.pathname.startsWith("/api/")) {
      if (!authed) {
        res.statusCode = 401;
        return res.end("{}");
      }
      res.setHeader("Content-Type", "application/json");
      return res.end(JSON.stringify([{ id: 1 }]));
    }
    if (url.pathname === "/auth/login") {
      return html(`<!doctype html><body>
<input placeholder="Enter your email" id="e"><button id="go">Continue</button>
<script>
go.onclick=()=>{go.remove();e.insertAdjacentHTML('afterend','<input type="password" id="p"><button id="l">Login</button>');
document.getElementById('l').onclick=async()=>{const r=await fetch('/api/login',{method:'POST',body:JSON.stringify({email:e.value,password:p.value})});if(r.ok)location.href='/auth/select-organisation'}}
</script></body>`);
    }
    if (url.pathname === "/auth/select-organisation") {
      return html(`<!doctype html><body>
<div class="ant-select" id="o"><div class="ant-select-selector"><span class="ant-select-selection-item" id="cur">Other Org</span><input role="combobox"></div></div>
<div id="opts" style="display:none"><div class="ant-select-item-option">Test Org</div><div class="ant-select-item-option">Other Org</div></div>
<button id="n">Next</button>
<script>
o.onclick=()=>opts.style.display='block';
document.querySelectorAll('.ant-select-item-option').forEach(x=>x.onclick=()=>{cur.textContent=x.textContent;opts.style.display='none'});
n.onclick=()=>{if(cur.textContent==='Test Org'){document.cookie='org=1; path=/';location.href='/dashboard'}};
</script></body>`);
    }
    if (!authed) {
      res.statusCode = 302;
      res.setHeader("Location", "/auth/login");
      return res.end();
    }
    docs++;
    if (opts.expireAfterDocs && docs > opts.expireAfterDocs && !expiredOnce) {
      expiredOnce = true;
      sessions.clear(); // server-side session death
      res.statusCode = 302;
      res.setHeader("Location", "/auth/login");
      return res.end();
    }
    const menu = ["Dashboard", "Customers", "Settings"]
      .map(
        (n) =>
          `<li role="menuitem" class="ant-menu-item" onclick="location.href='/${n === "Dashboard" ? "dashboard" : n.toLowerCase()}'"><span class="ant-menu-title-content">${n}</span></li>`,
      )
      .join("");
    const shell = (title: string, body: string) =>
      html(`<!doctype html><body>
<aside class="ant-layout-sider"><ul class="ant-menu">${menu}</ul></aside>
<main><h1>${title}</h1>${body}</main>
<script>
fetch('/api/data').then(r=>{if(r.status===401)location.href='/auth/login'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.ant-modal-wrap').forEach(m=>m.style.display='none');document.querySelectorAll('.ant-select-dropdown').forEach(d=>d.classList.add('ant-select-dropdown-hidden'))}});
</script></body>`);
    if (url.pathname === "/dashboard")
      return shell(
        "Dashboard",
        `<a href="/customers">All customers</a> <a href="/danger/wipe">Danger zone</a>`,
      );
    if (url.pathname === "/settings")
      return shell("Settings", `<button class="ant-btn">Delete everything</button>`);
    if (url.pathname.startsWith("/customers/"))
      return shell("Customer " + url.pathname.split("/")[2], `<div role="tablist" class="ant-tabs-nav"></div>`);
    if (url.pathname === "/customers")
      return shell(
        "Customers",
        `
<div class="ant-tabs-nav">
  <div role="tab" aria-selected="true" id="t1" onclick="sw(1)">Overview</div>
  <div role="tab" aria-selected="false" id="t2" onclick="sw(2)">Notes</div>
</div>
<div id="p1">
  <div class="ant-form-item"><div class="ant-form-item-label"><label class="ant-form-item-required" title="Customer name">Customer name</label></div>
    <input placeholder="Type a name" maxlength="50"></div>
  <div class="ant-form-item"><div class="ant-form-item-label"><label title="Status">Status</label></div>
    <div class="ant-select" id="sel"><div class="ant-select-selector"><input role="combobox" readonly><span class="ant-select-selection-placeholder">Pick status</span></div></div></div>
  <button class="ant-btn ant-btn-primary" onclick="openM()"><span role="img" aria-label="plus"></span><span>Create New</span></button>
  <button class="ant-btn ant-btn-dangerous" onclick="fetch('/api/mutate',{method:'POST'})">Delete customer</button>
  <div class="ant-table"><table><thead><tr><th class="ant-table-column-has-sorters">Name</th><th>Actions</th></tr></thead>
   <tbody class="ant-table-tbody"><tr class="ant-table-row"><td><a href="/customers/123">Alice</a></td><td><button aria-label="edit">e</button></td></tr>
   <tr class="ant-table-row"><td><a href="/customers/456">Bob</a></td><td><button aria-label="edit">e</button></td></tr></tbody></table></div>
</div>
<div id="p2" style="display:none"><div class="ant-form-item"><div class="ant-form-item-label"><label title="Note text">Note text</label></div><textarea placeholder="Write a note"></textarea></div></div>
<div class="ant-modal-wrap" id="m" style="display:none"><div class="ant-modal"><div class="ant-modal-content">
  <button class="ant-modal-close" aria-label="Close">x</button>
  <div class="ant-modal-title">Create customer</div>
  <div class="ant-form-item"><div class="ant-form-item-label"><label class="ant-form-item-required" title="Email">Email</label></div><input placeholder="name@company.com"></div>
  <button class="ant-btn">Cancel</button>
  <button class="ant-btn ant-btn-primary" onclick="fetch('/api/mutate',{method:'POST'})">Save</button>
</div></div></div>
<div class="ant-select-dropdown ant-select-dropdown-hidden" id="dd" style="position:absolute;top:200px;left:200px;background:#fff"><div><div class="ant-select-item-option" title="Active">Active</div><div class="ant-select-item-option" title="Inactive">Inactive</div></div></div>
<script>
function sw(n){p1.style.display=n==1?'':'none';p2.style.display=n==2?'':'none';t1.setAttribute('aria-selected',n==1);t2.setAttribute('aria-selected',n==2)}
function openM(){m.style.display='block'}
sel.onclick=()=>dd.classList.remove('ant-select-dropdown-hidden');
</script>`,
      );
    html("not found", 404);
  });
  return {
    origin: app.origin,
    close: app.close,
    stats: () => ({ docs, logins, rejected, mutations, forbidden }),
  };
}

let dir: string;
beforeEach(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "wks-crawl-"));
  process.env.CRAWL_TEST_EMAIL = EMAIL;
  process.env.CRAWL_TEST_PASSWORD = PASS;
});
afterEach(async () => {
  delete process.env.CRAWL_TEST_EMAIL;
  delete process.env.CRAWL_TEST_PASSWORD;
  if (process.env.WKS_KEEP_DIR) process.stderr.write(`KEPT ${dir}\n`);
  else await rm(dir, { recursive: true, force: true });
});

const config = (origin: string, extra: Record<string, unknown> = {}) =>
  CrawlerConfig.parse({
    scope: "fixture",
    app: {
      baseUrl: origin,
      startPath: "/dashboard",
      allowedPathPrefixes: ["/dashboard", "/customers", "/settings", "/auth/login"],
      deniedPathPrefixes: ["/danger"],
    },
    auth: {
      loginPath: "/auth/login",
      emailEnv: "CRAWL_TEST_EMAIL",
      passwordEnv: "CRAWL_TEST_PASSWORD",
      steps: [
        { action: "fill", target: { placeholder: "Enter your email" }, value: "${env:CRAWL_TEST_EMAIL}" },
        { action: "click", target: { role: "button", name: "Continue" } },
        { action: "fill", target: { css: "input[type=password]" }, value: "${env:CRAWL_TEST_PASSWORD}" },
        { action: "click", target: { role: "button", name: "Login" } },
        { action: "antdSelect", target: { css: ".ant-select" }, value: "Test Org", onlyOnPath: "^/auth/select-organisation", optional: true },
        { action: "click", target: { role: "button", name: "Next" }, onlyOnPath: "^/auth/select-organisation", optional: true },
      ],
      successMarker: "aside.ant-layout-sider",
      unauthorizedApiOrigins: [origin],
      loginTimeoutMs: 15000,
    },
    limits: { navigationTimeoutMs: 15000, settleMs: 100, pageBudgetMs: 60000 },
    output: { dir: path.join(dir, "kb"), privateDir: path.join(dir, "private") },
    ...extra,
  });

const readJson = async <T>(f: string) => JSON.parse(await readFile(path.join(dir, "kb", f), "utf8")) as T;

describe("crawler against a fixture CRM", () => {
  it("scans everything, logs in again when the session dies, never mutates, and stops when done", async () => {
    const app = await crm({ expireAfterDocs: 3 });
    try {
      const r = await runScan(config(app.origin), { log: () => {} });
      expect(r.status).toBe("complete");
      expect(r.exitCode).toBe(0);
      expect(r.relogins).toBeGreaterThanOrEqual(2); // initial login + at least one recovery
      const s = app.stats();
      expect(s.logins).toBeGreaterThanOrEqual(2);
      expect(s.mutations).toBe(0);
      expect(s.forbidden).toBe(0);

      const index = await readJson<{ pages: { id: string; route: string }[] }>("index.json");
      const routes = index.pages.map((p) => p.route).sort();
      expect(routes).toContain("/dashboard");
      expect(routes).toContain("/customers");
      expect(routes).toContain("/settings");
      // two record rows share one template: only one is scanned
      expect(routes.filter((x) => x.startsWith("/customers/")).length).toBe(1);
      expect(routes.some((x) => x.startsWith("/danger"))).toBe(false);

      const cp = await readJson<{ status: string; queue: unknown[]; failed: object }>(".state/checkpoint.json");
      expect(cp.status).toBe("complete");
      expect(cp.queue).toHaveLength(0);
      expect(Object.keys(cp.failed)).toHaveLength(0);

      const customers = await readJson<{
        elements: { name: string; verified: boolean; stability: string; field?: { required: boolean }; options?: { labels?: string[] }; locator: { preferred: { code: string } | null } }[];
        states: { kind: string; title: string; elements: { name: string }[] }[];
      }>("pages/customers.json");
      const name = customers.elements.find((e) => e.name === "Customer name")!;
      expect(name.verified).toBe(true);
      expect(name.stability).toBe("high");
      expect(name.field?.required).toBe(true);
      const status = customers.elements.find((e) => e.name === "Status")!;
      expect(status.options?.labels).toEqual(["Active", "Inactive"]);
      expect(customers.states.find((x) => x.kind === "tab")?.title).toBe("Notes");
      const dialog = customers.states.find((x) => x.kind === "dialog")!;
      expect(dialog.elements.map((e) => e.name)).toEqual(expect.arrayContaining(["Email", "Save"]));

      const files = await readdir(path.join(dir, "kb"));
      for (const f of ["index.json", "READINESS.md", "AI_GUIDE.md", "locator-index.json", "api-endpoints.json", "navigation.json", "page-objects"])
        expect(files).toContain(f);
      const po = await readFile(path.join(dir, "kb", "page-objects", "CustomersPage.ts"), "utf8");
      expect(po).toContain("class CustomersPage");
      expect(po).toContain("get customerNameInput()");
      // the login page was captured while logged out
      expect(index.pages.some((p) => p.route === "/auth/login")).toBe(true);
      // nothing secret is persisted in the KB
      const all = (await readdir(path.join(dir, "kb", "pages"))).filter((n) => n.endsWith(".json"));
      for (const f of all) expect(await readFile(path.join(dir, "kb", "pages", f), "utf8")).not.toContain(PASS);
    } finally {
      await app.close();
    }
  });

  it("resumes from the checkpoint after a partial run", async () => {
    const app = await crm();
    try {
      const first = await runScan(config(app.origin), { limit: 1, log: () => {} });
      expect(first.status).toBe("partial");
      expect(first.exitCode).toBe(4);
      const second = await runScan(config(app.origin), { log: () => {} });
      expect(second.status).toBe("complete");
      expect(second.pagesThisRun).toBeGreaterThan(0);
      const index = await readJson<{ pages: unknown[] }>("index.json");
      expect(index.pages.length).toBeGreaterThanOrEqual(4);
    } finally {
      await app.close();
    }
  });

  it("stops without retrying when the credentials are rejected (no lockout loop)", async () => {
    const app = await crm();
    try {
      process.env.CRAWL_TEST_PASSWORD = "wrong-password";
      const r = await runScan(config(app.origin), { log: () => {} });
      expect(r.status).toBe("auth_blocked");
      expect(r.exitCode).toBe(3);
      expect(app.stats().rejected).toBe(1);
      const cp = await readJson<{ status: string }>(".state/checkpoint.json");
      expect(cp.status).toBe("auth_blocked");
    } finally {
      await app.close();
    }
  });

  it("stops with a clear code when credentials are not provided", async () => {
    const app = await crm();
    try {
      delete process.env.CRAWL_TEST_PASSWORD;
      const r = await runScan(config(app.origin), { log: () => {} });
      expect(r.exitCode).toBe(3);
      expect(r.stopReason).toContain("CREDENTIALS_MISSING");
      expect(app.stats().logins).toBe(0);
    } finally {
      await app.close();
    }
  });
});
