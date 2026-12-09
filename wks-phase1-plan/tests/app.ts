import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { stringify } from "yaml";
import { parseYaml, loadConfig } from "../src/config.js";
import type { Config } from "../src/contracts.js";
import { serve } from "./fixture.js";
export const gold = [
  "open-filter",
  "preview",
  "status",
  "q",
  "next",
  "records",
  "region",
  "shadow-button",
  "details",
];
const shell = '<div data-testid="authenticated-shell">Workspace</div>';
export async function fixture(
  custom?: (pathname: string) => string | undefined,
  options: { redirect?: string; mfa?: boolean } = {},
) {
  const root = await mkdtemp(path.join(tmpdir(), "wks-"));
  let expired = false,
    forbidden = 0,
    loginCount = 0,
    rename = false;
  const app = await serve(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://fixture");
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    if (url.pathname === "/login") {
      if (req.method === "POST") {
        let data = "";
        for await (const chunk of req) data += chunk;
        if (data !== "fixture%40example.test:Fixture-Password-123") {
          res.statusCode = 401;
          return res.end();
        }
        loginCount++;
        res.setHeader(
          "Set-Cookie",
          "fixture_session=FixtureCookie-Secret; Path=/; HttpOnly",
        );
        return res.end("ok");
      }
      return res.end(
        '<label>Email<input id="email"></label><label>Password<input id="pwd" type="password"></label><button onclick="login()">Sign in</button><script>async function login(){let r=await fetch("/login",{method:"POST",body:encodeURIComponent(email.value)+":"+pwd.value});if(r.ok)location.href="/app"}</script>',
      );
    }
    if (url.pathname === "/unsafe" || url.pathname === "/app/delete") {
      forbidden++;
      return res.end("mutated");
    }
    if (
      expired ||
      !req.headers.cookie?.includes("fixture_session=FixtureCookie-Secret")
    ) {
      res.statusCode = 401;
      return res.end("login");
    }
    if (options.mfa && url.pathname === "/app")
      return res.end(
        '<label>One-time code<input autocomplete="one-time-code"></label>',
      );
    if (url.pathname === "/app/denied") {
      res.statusCode = 403;
      return res.end();
    }
    if (url.pathname === "/app/forward") {
      res.writeHead(302, { location: "/app/details" });
      return res.end();
    }
    if (url.pathname === "/app/redirect") {
      res.writeHead(302, { location: options.redirect ?? "/unsafe" });
      return res.end();
    }
    const html = custom?.(url.pathname);
    if (html !== undefined) return res.end(shell + html);
    if (url.pathname === "/app/details")
      return res.end(
        shell +
          '<title>Details</title><h1>Details</h1><button data-testid="details">Close details</button>',
      );
    if (url.pathname === "/app/frame")
      return res.end('<button data-testid="region">Region</button>');
    return res.end(
      shell +
        `<title>Inventory</title><h1>Inventory</h1><a href="/app/details">Details</a>
  <label>Search<input data-testid="q" type="search" value="Fixture-Field-Secret"></label>
  <button data-testid="open-filter" onclick="dlg.showModal()">Filter</button>
  <dialog id="dlg" aria-label="Filters"><label>Status<select data-testid="status"><option>Active</option><option>Inactive</option></select></label></dialog>
  <button data-testid="preview" onclick="window.open('/app/details')">Preview</button>
  <button role="tab" data-testid="view-tab" aria-selected="false" onclick="this.setAttribute('aria-selected','true')">Summary</button>
  <button role="combobox" data-testid="choose" aria-label="Category" aria-controls="choices" onclick="choices.hidden=false">Choose</button><div id="choices" role="listbox" hidden><span role="option">Standard</span></div>
  <table data-testid="records" data-row-key-column="Name"><thead><tr><th>Name</th></tr></thead><tbody><tr><td>Fixture-Row-Secret</td><td><button data-action="edit">Edit</button></td></tr></tbody></table>
  <nav aria-label="Pagination"><button data-testid="next" onclick="this.disabled=true">Next</button></nav>
  <button onclick="fetch('/unsafe',{method:'POST'})">Add New</button><a href="/app/delete">Delete</a>
  <button>Duplicate</button><button>Duplicate</button><button disabled>Disabled</button><button hidden>Hidden</button>
  <iframe title="Area" data-testid="area" src="/app/frame"></iframe>
  <x-open></x-open><script>document.querySelector('x-open').attachShadow({mode:'open'}).innerHTML='<button data-testid="shadow-button">${rename ? "Changed" : "Shadow"}</button>'</script>`,
    );
  });
  const c = parseYaml(
    await readFile("config/scanner.example.yaml", "utf8"),
  ) as Config;
  Object.assign(c.application, {
    allowedOrigins: [app.origin],
    allowedPathPrefixes: ["/app"],
    seedUrls: [app.origin + "/app"],
  });
  Object.assign(c.auth, {
    loginUrl: app.origin + "/login",
    checkUrl: app.origin + "/app",
    allowedLoginOrigins: [app.origin],
    emailEnv: "WKS_FIXTURE_EMAIL",
    passwordEnv: "WKS_FIXTURE_PASSWORD",
    timeoutMs: 3500,
  });
  Object.assign(c.browser, { headless: true, timeoutMs: 3500 });
  Object.assign(c.discovery, { settleMs: 60, maxRunMs: 60000 });
  Object.assign(c.security, {
    allowedAssetOrigins: [app.origin],
    deniedPathPrefixes: ["/app/delete", "/unsafe"],
  });
  const file = path.join(root, "config.yaml");
  await writeFile(file, stringify(c));
  const settings = await loadConfig(file, root);
  return {
    settings,
    root,
    file,
    origin: app.origin,
    expire: () => {
      expired = true;
    },
    rename: () => {
      rename = true;
    },
    audit: () => ({ forbidden, loginCount }),
    close: async () => {
      await app.close();
      await rm(root, { recursive: true, force: true });
    },
  };
}
export function credentials() {
  process.env.WKS_FIXTURE_EMAIL = "fixture@example.test";
  process.env.WKS_FIXTURE_PASSWORD = "Fixture-Password-123";
}
