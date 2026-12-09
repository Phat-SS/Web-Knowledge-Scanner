import { expect, test } from "vitest";
import { fixture, credentials } from "./app.js";
import { authenticate, visitProtected } from "../src/auth.js";
import { openBrowser, clearAuth } from "../src/browser.js";
test("T01/T02/T04 ownership, manual and automatic login, restart, popup, expiry and clear", async () => {
  const f = await fixture();
  credentials();
  try {
    const manual = await authenticate(f.settings, "manual", async (s, m) => {
      const r = await openBrowser(s, m);
      // Drive the user side of the headed fixture without reading scanner credentials.
      void (async () => {
        await r.page.getByLabel("Email").fill("fixture@example.test");
        await r.page.getByLabel("Password").fill("Fixture-Password-123");
        await r.page.getByRole("button", { name: "Sign in" }).click();
      })().catch(() => {});
      return r;
    });
    expect(manual).toEqual({ status: "verified" });
    expect(await authenticate(f.settings, "reuse")).toEqual(manual);
    await clearAuth(f.settings);
    expect(await authenticate(f.settings, "reuse")).toMatchObject({
      code: "AUTH_REQUIRED",
    });
    expect(await authenticate(f.settings, "auto")).toEqual(manual);
    const r = await openBrowser(f.settings, "reuse");
    try {
      await expect(openBrowser(f.settings, "reuse")).rejects.toThrow(
        "WKS_PROFILE_BUSY",
      );
      await visitProtected(r.page, f.settings, f.origin + "/app");
      const [popup] = await Promise.all([
        r.page.waitForEvent("popup"),
        r.page.getByTestId("preview").click(),
      ]);
      expect(await popup.opener()).toBe(r.page);
      expect(r.tabs.entries.size).toBe(2);
      await expect(
        visitProtected(r.page, f.settings, f.origin + "/app/denied"),
      ).rejects.toThrow("ACCESS_DENIED");
    } finally {
      await r.close();
    }
    f.expire();
    expect(await authenticate(f.settings, "reuse")).toMatchObject({
      code: "AUTH_REQUIRED",
    });
    expect(f.audit()).toEqual({ forbidden: 0, loginCount: 2 });
  } finally {
    await f.close();
  }
});
