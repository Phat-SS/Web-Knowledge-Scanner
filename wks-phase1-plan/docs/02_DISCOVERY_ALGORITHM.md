# 02 — Discovery algorithm

## Queue and state identity
BFS by scope -> canonical route -> state fingerprint. Seed URLs explicitly supplied; discovered links from anchors, navigation/menu, approved UI transitions and browser events. URL parsing via WHATWG URL; exact allowed origins and path boundary, reject credentials in URL, javascript/data/file/blob and external redirects. Preserve approved semantic query keys, route hashes when SPA; drop known tracking keys, redact sensitive values, retain private URL only when necessary in restricted journal. For unknown query keys defer rather than silently collapse semantically distinct routes. Dynamic record IDs normalized only via configured templates; preserve representative private replay path, never enumerate arbitrary customer IDs. Avoid sitemap or API crawling beyond approved scope. Auth origin only for login. Queue priority seed -> static links -> new tabs -> approved dynamic state. Depth, per-page states/options/scroll/pages/total actions/time caps; checkpoint reason for every dropped candidate.

State key = scope + canonical route + normalized semantic structure (headings/landmarks, active tabs, dialog stack, roles/names, frame structure, component state) + approved state tokens (e.g. filter choice category). Exclude timestamps, random IDs, customer rows, live counts. URL alone insufficient; avoid exploding on every row/page number, record observed representative page metadata separately. Do not merge states if meaningful visible controls differ. Stable deterministic hash with collision check. Store before/after graph, action source, type, restore path. `not_observed` != removed.

## Scan loop (pseudocode)
```text
validate config, verify auth, attach browser events, restore pending queue
while frontier not empty and budget remains:
  check cancellation/session
  item = claim transactionally
  verify policy for URL and restore actions; navigate/replay; wait bounded readiness
  capture DOM + ARIA + frames; sanitize and merge; classify components
  derive candidates; verify unique count + same node in exact frame/container
  write state and queue static approved links; record blocked candidates
  for each candidate action in stable order:
    restore and verify parent state; re-resolve element identity
    if policy denies or identity ambiguous: record skipped; continue
    register event correlation BEFORE action; execute once
    observe URL/SPA/modal/dropdown/popup/DOM/network outcome within budget
    capture current and newly opened allowed states; enqueue and record transition
    restore parent state (safe close/back or seed + approved replay); verify fingerprint
    if restore fails or effect uncertain: stop branch, mark partial, do not retry blindly
  commit checkpoint, including errors and unresolved events
stage export, validate schemas/references/privacy, publish if valid; retain previous on error
```

## Capture inventory
| Component | Required fields / behavior |
|---|---|
| Page/title | canonical URL, route, document title, headings H1-H6, breadcrumbs, landmarks, active tab, readiness |
| Button/link/menu | role, accessible name, text/title/aria-label, href (sanitized), id/name/testid, enabled/visible, target and context, action outcome |
| Input/search | associated label, placeholder, input type, required, min/max/step, maxlength, pattern only if safe, disabled/readOnly, autocomplete type; NEVER actual user value |
| Native select | options text/value only if non-sensitive, disabled/default option, multi-select; inspect without change |
| Custom dropdown/filter | approved open action, aria-expanded/controls/owns, listbox/menu/portal correlation, all rendered options, disabled/multi, scroll or load more if specifically approved, options completeness |
| Modal/drawer | role dialog, aria-modal, heading/title, trigger element, close action, nesting |
| Table/grid | header/column names, sortable/filterable, pagination, row key strategy, row action templates, sample counts (not raw records), empty/loaded state |
| Pagination | next/prev/first/last, page size selector, total if safe, current page representative, bounded traversal |
| Checkbox/radio/switch | accessible label/group, state and available options; no toggling unless explicitly approved |
| Tabs/accordion | group, active/expanded state, panel association and transition |
| iframe/shadow DOM | parent chain and origin, stable selectors; unsupported regions clearly reported |

### Filter deep scan
Open approved filter button (may open drawer). Capture nested fields and native/custom dropdown choices. Handle portal outside parent using aria-controls/id or verified relation to trigger; ambiguous portal -> review. For remote or virtualized list, scroll within list and collect deduped options until known end, repeated no-change, or cap; optional approved search terms only, no brute-force. Do not select/apply options by default. If options represent user/customer names, store option type/count + sanitized template, not records. `complete` only when known end and privacy policy permits; otherwise `partial` with reason (cap/remote query/virtualized/permission/redacted). For pagination capture controls even if movement not approved. If approved, scan representative pages until last/no change/cap; do not crawl each business row.

## Locator generation
Build stable testid (configured attr), role/name exact, associated label, stable id/name via escaped CSS, scoped text/placeholder, CSS, relative XPath. Capture literal name/id/title separately. Prefer semantic stable locators or explicit testing contract; never absolute XPath as preferred. `getByRole` derived from actual accessible semantics (use aria snapshot or browser AX plus candidate validation), not just innerText. Verify count=1 in scope and same observed node via transient handle/identity comparison; count alone not enough. Verify after rerender where possible. Store status VERIFIED / AMBIGUOUS / UNVERIFIED / UNSUPPORTED and reason. A disabled/hidden element can have valid locator identity but not actionable. Use frame and container chains; if duplicate name, disambiguate by dialog/form/section, not positional shortcuts. Capture XPath if representable; null/unsupported in shadow context. Dynamic ID patterns recorded as unstable. Escape CSS and XPath; no arbitrary eval for locator resolution. Use template with parameterized row business key; verify instantiated fixture sample, mark template UNVERIFIED until bound and uniquely validated. MCP refs and CDP node IDs ephemeral.

## Resume / incremental / performance
SQLite journal states pending/running/done/skipped/failed; per action record intent before side effect; recovery of running action = inspect state, never replay uncertain action automatically. Reuse known locators only after live revalidation; diff state fingerprints, rescan changed pages and relevant transition neighbors. Keep previous versions; partial scan does not delete unseen elements. Serial state mutation; optional parallel passive independent contexts later after auth and rate limits. Bounded DOM extraction batches; avoid screenshot unless debug enabled, avoid raw HTML/network. AI optional only for alias suggestions/classification from sanitized metadata; cache by fingerprint, budget per run, do not let AI author verified selectors without browser validation.
