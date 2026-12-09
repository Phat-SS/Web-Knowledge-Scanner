import type { Config } from "./contracts.js";
export const under = (p: string, prefix: string) =>
  p === prefix || p.startsWith(prefix + "/");
const unsafeText =
  /[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:bearer\s|password\s*[:=]|token\s*[:=]|secret\s*[:=])|[A-Za-z\d_-]{32,}|\b\d{7,}\b/i;
export function clean(s: string | null | undefined) {
  const value = (s ?? "").normalize().replace(/\s+/g, " ").trim();
  return value.length > 180 || unsafeText.test(value) ? "" : value;
}
export function routeUrl(c: Config, input: string, base?: string) {
  try {
    const u = new URL(input, base);
    if (
      !c.application.allowedOrigins.includes(u.origin) ||
      u.username ||
      u.password ||
      /%|\\/.test(u.pathname) ||
      !clean(u.pathname)
    )
      return null;
    if (
      !c.application.allowedPathPrefixes.some((p) => under(u.pathname, p)) ||
      c.security.deniedPathPrefixes.some((p) =>
        under(u.pathname.toLowerCase(), p.toLowerCase()),
      )
    )
      return null;
    for (const [k, v] of [...u.searchParams]) {
      if (/^utm_/.test(k)) {
        u.searchParams.delete(k);
        continue;
      }
      if (
        !c.application.semanticQueryKeys.includes(k) ||
        /token|secret|code|password|auth|session/i.test(k) ||
        !/^[\w.-]{1,48}$/.test(v) ||
        !clean(v)
      )
        return null;
    }
    if (
      u.hash &&
      (!/^#\/?[\w/-]+$/.test(u.hash) ||
        !clean(u.hash) ||
        (u.hash.startsWith("#/") &&
          !c.application.allowedPathPrefixes.some((p) =>
            under(u.hash.slice(1), p),
          )))
    )
      return null;
    if (
      c.security.deniedPathPrefixes.some((p) =>
        under(u.hash.slice(1).toLowerCase(), p.toLowerCase()),
      )
    )
      return null;
    u.searchParams.sort();
    return u.href;
  } catch {
    return null;
  }
}
export function publicRoute(c: Config, input: string) {
  const u = new URL(input);
  for (const t of c.application.routeTemplates) {
    const pattern = t.split("/"),
      parts = u.pathname.split("/");
    if (
      pattern.length === parts.length &&
      pattern.every((p, i) => p.startsWith(":") || p === parts[i])
    )
      return u.origin + t + u.search + u.hash;
  }
  return u.href;
}
