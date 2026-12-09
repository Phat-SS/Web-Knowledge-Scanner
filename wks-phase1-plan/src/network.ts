import type { Request, Route, BrowserContext } from "playwright";
import type { Config } from "./contracts.js";
import { publicRoute, routeUrl, under } from "./policy.js";
import { hash } from "./config.js";
import { pino } from "pino";
type ApiRead = (url: URL, method: string) => boolean;
// Emit only configured origins and paths. Dynamic suffixes, query strings
// and fragments can contain customer data even on approved requests.
function logUrl(c: Config, raw: string) {
  const u = URL.parse(raw);
  if (!u || u.username || u.password) return "[redacted]";
  if (c.security.allowedReadRequests.some(rule =>
    rule.origin === u.origin && rule.path === u.pathname))
    return u.origin + u.pathname;
  if (c.application.allowedOrigins.includes(u.origin)) {
    const prefix = c.application.allowedPathPrefixes
      .filter(p => under(u.pathname, p)).sort((a, b) => b.length - a.length)[0];
    if (prefix) return u.origin + prefix + (prefix === u.pathname ? "" : "/[redacted]");
  }
  if (c.security.allowedAssetOrigins.includes(u.origin) ||
      c.security.allowedReadRequests.some(rule => rule.origin === u.origin) ||
      c.application.allowedOrigins.includes(u.origin)) return u.origin + "/[redacted]";
  return "[redacted]";
}

function failureReason(error: unknown) {
  if (!(error instanceof Error)) return "unknown_error";
  const line = error.message.split("\n", 1)[0];
  const code = line.match(/\b(ECONNRESET|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|ETIMEDOUT|EPIPE|ERR_CERT_AUTHORITY_INVALID|ERR_CERT_DATE_INVALID)\b/);
  if (code) return code[1];
  if (error.name === "TimeoutError" || /timed?\s*out|timeout/i.test(line)) return "timeout";
  if (/closed|disposed/i.test(line)) return "target_closed";
  if (/abort|cancel/i.test(line)) return "cancelled";
  if (/socket hang up/i.test(line)) return "connection_reset";
  return "unknown_error";
}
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
  runId?: string,
) {
  const log = pino({ level: c.output.logLevel, base: undefined }, process.stderr);
  await ctx.routeWebSocket("**/*", (ws) => {
    issues.add("websocket_blocked");
    ws.close();
  });
  const deny = async (route: Route, reason: string) => {
    issues.add(reason);
    await route.abort("blockedbyclient").catch(() => {});
  };
  await ctx.route("**/*", async (route) => {
    const r = route.request();
    let pageUrl = "";
    // Snapshot attribution before the first await. Some navigation requests
    // arrive before Playwright has attached the destination frame.
    try {
      const frame = r.frame();
      pageUrl = r.isNavigationRequest() && !frame.parentFrame() ? r.url() : frame.page().url();
    } catch {
      if (r.isNavigationRequest()) pageUrl = r.url();
    }
    let stage = "policy";
    let status: number | undefined;
    try {
      if (!approved(c, r, login, allowApiRead)) return await deny(route, "request_blocked");
      // Chromium can follow redirects outside a Playwright route handler. Stop at
      // the first response before returning any redirect to the browser.
      stage = "fetch";
      const res = await route.fetch({
        maxRedirects: 0,
        maxRetries: 0,
        timeout: c.browser.timeoutMs,
      });
      try {
        status = res.status();
        stage = "response";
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
          stage = "fulfill";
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
        stage = "fulfill";
        await route.fulfill({ response: res });
        stage = "dispose";
      } finally {
        await res.dispose();
      }
    } catch (error) {
      const page = routeUrl(c, pageUrl);
      log.error({
        event: "request_failed", runId, page: logUrl(c, pageUrl),
        pageId: page ? "p-" + hash(publicRoute(c, page)) : undefined,
        request: logUrl(c, r.url()),
        method: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"].includes(r.method()) ? r.method() : "other",
        resourceType: r.resourceType(), stage, status, reason: failureReason(error),
      });
      await deny(route, "request_failed");
    }
  });
}
