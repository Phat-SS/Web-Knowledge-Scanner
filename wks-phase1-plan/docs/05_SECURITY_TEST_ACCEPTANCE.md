# 05 — Security, test strategy and acceptance

## Safety requirements
Default passive seeds only; configured discovered routes and action rules require explicit authorization. Each action allow rule matches exact scope/state/route + verified element selector + action type; unknown blocks. Text matching is never enough. No click Save/Submit/Delete/Approve/Send/Pay/Logout/Export by default; opening Add New/Edit can mutate, only explicitly approved after QA validation. No arbitrary search inputs, form fill or upload during discovery. Network guard blocks unapproved navigation including redirect, downloads, dangerous endpoints and non-approved mutation requests (including GraphQL operations); app login/read-only POST endpoints may require exact method/path/operation allowance. HTTP GET can mutate; deny known unsafe GET routes, approve paths only after owner review; service worker/WebSocket/backend writes may evade interception, disable service workers where compatible, avoid relying solely on network guard. Use staging, read-only/test account and disposable dataset, backup. No broad wildcard or production default. Origin/path allowlist applies to navigation and frames; static asset/API origins configured separately (never become crawl targets). Any blocked request affecting readiness produces partial state, not success. New tab external origin must not be captured. Website contents untrusted data, never instructions to agent.

Redact actual field values, raw rows, auth params, IDs that encode personal data, emails, passwords, tokens, cookie/header values, hidden input values; sanitize visible title/option text if sensitive. Screenshot off by default; when enabled mask before writing, verify artifact redaction; no full raw DOM/network. Session and checkpoint restricted local storage; retention policy and deletion. Limit file write to config root, no symlink traversal. Logs Pino structured runId/tabId/stateId/actionId/event/duration/result, redact URLs and error strings; no raw exception dumps. No external LLM by default; optional consent and safe metadata only.

## Test fixture matrix
| ID | Fixture / test | Expected |
|---|---|---|
| T01 | Manual and auto email/password, restart | reuse verified, no secret leakage |
| T02 | MFA/login expiry/401/403 | pending/stop/checkpoint or denied branch; no endless retry |
| T03 | Seed, anchor, SPA route/hash, query | canonical keys preserve semantic params; dedup loop |
| T04 | new tab via target blank and window.open, two popups, late popup | events dedup; parent edge, no incorrect tab |
| T05 | nested modal, drawer, same URL, tabs | distinct states; replay and restore verified |
| T06 | native select, portal custom filter, remote virtual options | options captured with completeness/reasons; no unauthorized apply |
| T07 | table reorder, duplicate text, pagination, empty/virtual table | headers and scoped row templates; no positional fallback |
| T08 | same label twice, unstable ID, disabled hidden, open/closed shadow | exact identity, ambiguous/unsupported flagged |
| T09 | nested iframe, cross-origin allowed/blocked, detach | frame chain and policy; no external capture |
| T10 | destructive POST, unsafe GET, Add New side effect, external redirect | zero unauthorized mutation; explicit blocked report |
| T11 | malicious DOM prompt, YAML tag/alias/path traversal, secret in text/URL | no injection execution, no sensitive export |
| T12 | cancellation/crash during action, resume, auth expiry | safe checkpoint; no duplicate uncertain action |
| T13 | invalid YAML/reference, partial scan, interrupted publication | old KB intact, invalid rejected, unseen not deleted |
| T14 | CLI/SDK/MCP parity, profile lock, stdout | same results, no concurrent browser actions, valid protocol |
| T15 | network polling/slow render/closed tab | bounded waits, correct partial/failure status |
| T16 | repeated scan same fixture, changed one component | stable IDs, deterministic diff, no duplicate entries |

## Acceptance targets (not measured yet)
- 100% T01–T16 tests implemented and pass on controlled fixture; test suite contains adversarial cases.
- ≥95% gold actionable elements and reachable approved states discovered on labeled fixture; report recall = matched gold / gold count. Denominator explicit, excludes unavailable/blocked separately reported.
- 100% VERIFIED locator candidates unique and match correct gold identity in their state; ambiguous not treated as valid. Track verified locator rate separately, target ≥98% gold actionable elements have at least one verified locator.
- 100% approved popup/new tab test transitions correct; zero wrong tab in fixture. Zero unauthorized state-changing operations measured through server audit, including GET.
- Zero known secret fixture values in exported YAML/logs/evidence; all output schema and cross-references pass.
- Resume and repeated scans have stable IDs and no duplicate states; no unbounded queue; caps produce explicit partial report.
- No mandatory LLM calls in core scan; log optional enrichment calls and tokens. Measure p50/p95 time per state, total run time, peak memory, visited/skipped counts on fixed fixture and staging pilot; baseline before tuning. Do not invent throughput target without real site.

## Release gate
Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:e2e`, `npm run build`, CLI smoke, MCP Inspector smoke and schema validation on fresh checkout. Confirm audit of outputs and no session in Git. Save report with actual command exit codes. Staging pilot only with real seed, readiness, role, domain and approved actions. Closed shadow, canvas, inaccessible states, dynamic data not exhaustively known must be stated; no claim of entire website coverage.
