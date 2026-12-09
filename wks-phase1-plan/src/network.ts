import type { Request, Route, BrowserContext } from "playwright";
import type { Config } from "./contracts.js";
import { routeUrl, under } from "./policy.js";
type ApiRead = (url: URL, method: string) => boolean;
function approved(c: Config, r: Request, login: boolean, allowApiRead?: ApiRead) {
  const u = new URL(r.url());
  if (
    u.username ||
    u.password ||
    /%/.test(u.pathname) ||
    c.security.deniedPathPrefixes.some((p) =>
      under(u.pathname.toLowerCase(), p.toLowerCase()),
    )
  )
    return false;
  const method = r.method();
  if (login && u.href === c.auth.loginUrl && ["GET", "POST"].includes(method))
    return true;
  if (r.isNavigationRequest()) return method === "GET" && !!routeUrl(c, u.href);
  if (
    method === "GET" &&
    c.security.allowedAssetOrigins.includes(u.origin) &&
    ["script", "stylesheet", "font", "image"].includes(r.resourceType()) &&
    /\.(?:js|css|woff2?|png|jpg|svg|ico|webp)$/i.test(u.pathname)
  )
    return true;
  if (["fetch", "xhr"].includes(r.resourceType()) && allowApiRead?.(u, method)) return true;
  return c.security.allowedReadRequests.some((rule) => {
    if (
      rule.origin !== u.origin ||
      rule.path !== u.pathname ||
      method !== rule.method ||
      u.search
    )
      return false;
    if (!rule.operation) return !/graphql/i.test(rule.path);
    // Only a named, server-registered persisted operation has an unambiguous contract.
    try {
      const body = r.postDataJSON();
      return (
        body.operationName === rule.operation &&
        Object.keys(body).every((k) => k === "operationName")
      );
    } catch {
      return false;
    }
  });
}
export async function guard(
  ctx: BrowserContext,
  c: Config,
  login: boolean,
  issues: Set<string>,
  allowApiRead?: ApiRead,
) {
  await ctx.routeWebSocket("**/*", (ws) => {
    issues.add("websocket_blocked");
    ws.close();
  });
  const deny = async (route: Route, reason: string) => {
    issues.add(reason);
    await route.abort("blockedbyclient").catch(() => {});
  };
  await ctx.route("**/*", async (route) => {
    try {
      const r = route.request();
      if (!approved(c, r, login, allowApiRead)) return await deny(route, "request_blocked");
      // Chromium can follow redirects outside a Playwright route handler. Stop at
      // the first response before returning any redirect to the browser.
      const res = await route.fetch({
        maxRedirects: 0,
        maxRetries: 0,
        timeout: c.browser.timeoutMs,
      });
      try {
        if (
          res.status() >= 300 &&
          res.status() < 400 &&
          res.headers().location
        ) {
          const dest = new URL(res.headers().location, r.url());
          const valid =
            routeUrl(c, dest.href) || (login && dest.href === c.auth.loginUrl);
          if (
            !valid ||
            !r.isNavigationRequest() ||
            !(
              ["GET", "HEAD"].includes(r.method()) ||
              res.status() === 303 ||
              res.status() === 302
            )
          )
            return await deny(route, "redirect_blocked");
          // Return an inert GET navigation so the destination goes through a fresh
          // route decision. Never forward the original body to the next endpoint.
          const href = dest.href
            .replaceAll("&", "&amp;")
            .replaceAll('"', "&quot;")
            .replaceAll("<", "&lt;");
          await route.fulfill({
            status: 200,
            headers: {
              "content-type": "text/html",
              "referrer-policy": "no-referrer",
              "content-security-policy": "default-src 'none'; base-uri 'none'",
            },
            body: '<meta http-equiv="refresh" content="0;url=' + href + '">',
          });
          return;
        }
        if (
          res
            .headers()
            ["content-disposition"]?.toLowerCase()
            .includes("attachment")
        )
          return await deny(route, "download_blocked");
        await route.fulfill({ response: res });
      } finally {
        await res.dispose();
      }
    } catch {
      await deny(route, "request_failed");
    }
  });
}
