# 06 — Official technical references

Reviewed 2026-12-08. Pin dependencies and verify API against installed version before implementation.
- Playwright authentication: https://playwright.dev/docs/auth — state, IndexedDB, sessionStorage caveats.
- Playwright pages: https://playwright.dev/docs/pages — context page and popup events.
- Playwright locator: https://playwright.dev/docs/locators — semantic locators, frame and open shadow limitations.
- Playwright locator API: https://playwright.dev/docs/api/class-locator — ARIA snapshot is YAML, not a complete permanent locator registry.
- Playwright browser type: https://playwright.dev/docs/api/class-browsertype — persistent context, dedicated profile, CDP connection tradeoffs.
- Playwright frames: https://playwright.dev/docs/api/class-frame — frame nesting and selectors.
- Playwright MCP: https://github.com/microsoft/playwright-mcp — persistent and isolated profiles, external browser connection.
- Chrome DevTools MCP: https://github.com/ChromeDevTools/chrome-devtools-mcp — optional inspection; see docs/advanced-usage.md for remote debugging.
- MCP TypeScript SDK: https://github.com/modelcontextprotocol/typescript-sdk — server packages/transport version; docs/serving/stdio.md.
