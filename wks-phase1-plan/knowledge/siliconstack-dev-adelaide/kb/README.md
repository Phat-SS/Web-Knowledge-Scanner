# Knowledge base: siliconstack-dev-adelaide

Generated 2026-12-10T10:40:49.921Z · 187 pages · readiness **NOT_READY**. Start with [AI_GUIDE.md](AI_GUIDE.md).

```
README.md            this file
AI_GUIDE.md          rules for writing tests from this KB (read first)
READINESS.md         scan status, metrics, blockers
GAPS.md / gaps.json  elements still lacking a stable locator (needs data-testid)
index.json           every page: id, route, status, counts, file links
routes.json          route list, record-page templates, skipped URLs
navigation.json      sidebar menu tree -> route
shell.json           sidebar/header shared by all pages
auth.json            login steps (env var names only)
api-endpoints.json   XHR/fetch endpoints with status + param/body keys
locator-index.json   pageId -> elementKey -> Playwright code (verified only)
pages/<id>.md        compact per-page brief (read this to write a test)
pages/<id>.json      full detail incl. alternative locators, options, states
page-objects/*.ts    generated Playwright page objects
```

Lookup recipe: find the route in `index.json` -> read `pages/<id>.md` -> copy locators from it or from `page-objects/` -> wait per "Wait for" line.
