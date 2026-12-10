# How an AI agent should use this knowledge base

Scope: `siliconstack-dev-adelaide` · base URL: https://crm.siliconstack.com.au

## Files
| File | Use |
|---|---|
| `index.json` | Start here: every page, route, status, link to its JSON/markdown |
| `pages/<id>.md` | Compact per-page brief (fields, buttons, tabs, dialogs, tables, APIs, verified locators). Read this first |
| `pages/<id>.json` | Full machine-readable detail incl. alternative locators and state |
| `locator-index.json` | `pageId -> elementKey -> Playwright code` for verified locators only |
| `page-objects/*.ts` | Generated Playwright page objects (verified, non-low-stability locators) |
| `shell.json` / `AppShell.ts` | Sidebar + header shared by every page |
| `navigation.json` | Sidebar menu tree and the route each item opens |
| `api-endpoints.json` | XHR/fetch endpoints with status codes and parameter/body **keys** (no values) |
| `auth.json` | Login steps (secrets referenced by env var name only) |
| `READINESS.md`, `coverage.json` | What is and is not covered. Check before trusting a page |

## Rules for writing tests
1. Use only locators from the KB. `preferred` is verified (matches exactly one node and that node was the observed element). Prefer stability `high`, then `medium`. Never use `low` or POSITIONAL locators in committed tests; ask for a `data-testid` instead.
2. Elements marked **NO UNIQUE LOCATOR** are not safe to automate. Report them as a gap.
3. Wait for readiness before asserting: the app shell (`aside.ant-layout-sider`), then `.ant-spin-spinning` detached, then the GET calls listed under "Wait for" on the page brief.
4. Dialogs/drawers/tabs are listed with the exact opener code. Open them before using their controls. Dialog locators are only unique while the dialog is open.
5. Authenticate once with Playwright `storageState` (see `auth.json`); do not log in per test. The CRM also keeps the selected organisation in `sessionStorage` (crm_selectedOrgCode, crm_selectedOrg, crm_selectedOrgInfo); restore it with an init script.
6. Data is shared and real-looking. Create records with a unique prefix (for example `AUTO-<timestamp>`) and clean up only records you created. Never run destructive actions against pre-existing data.
7. Dropdown option labels were sampled at scan time (PII masked). `options(N+)` means the list was longer than the sampling cap or lazily loaded.
8. Dynamic text (counts, dates, record names) is intentionally not used as a locator key.
