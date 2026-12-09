# MASTER IMPLEMENTATION PLAN — Web Knowledge Scanner v1

## 1. Product definition
Local-first scanner cho QA. Input: app id, env, role, locale, login URL, approved origins/routes, seed URLs, UI action policy, scan budget. Output: YAML knowledge bundle theo scope, dùng cho AI và code. Không cần model API để baseline scanner chạy; AI chỉ enrich alias/label/risk candidate từ metadata đã lọc, không được override policy. Không cần web UI; browser headed + CLI + MCP là MVP. Không cần PostgreSQL/Redis. SQLite là internal journal, YAML là public interchange.

### Non-goals
Không thực thi manual test suite, replay bug, tự sửa locator khi test fail, test assertion nghiệp vụ, tự tạo/xóa record, quét API ngoài browser, bypass permission, scan vô hạn. Không coi discovery là security penetration test. Không dùng credentials production mặc định.

## 2. Architecture & ownership
`CLI / SDK / custom MCP -> ScannerService -> AuthManager + BrowserManager + DiscoveryEngine + PolicyEngine -> Playwright -> KnowledgeWriter`.
- Playwright native chromium `launch`/`launchPersistentContext` là default, Chrome channel tùy config. CDP attach là adapter tùy chọn cho Chrome automation profile do user kiểm soát; CDP độ tương thích thấp hơn Playwright protocol. Không attach browser cá nhân mặc định.
- Một browser owner process cho một scope/profile; single concurrency cho thao tác làm đổi state. CLI và MCP process khác nhau share journal/knowledge nhưng không share một context đồng thời. `WKS_PROFILE_BUSY` nếu lock; muốn nhiều client cùng điều khiển thì phase sau local daemon + IPC. MCP stdio MVP có thể mở headed browser ở máy host; không giả định web chat có quyền local.
- State snapshot thu qua code, ARIA snapshot hỗ trợ semantic, DOM extractor lấy attribute và geometry (chỉ diagnostic). CDP chỉ enrich Chrome inspection. Playwright MCP/Chrome DevTools MCP riêng dùng debug thủ công khi scanner idle; không đồng thời điều khiển context; action ngoài core không tự được trust.
- Version pin sau compatibility spike: Node LTS, TS strict, playwright, zod, yaml (safe parse), commander, pino, SQLite adapter, Ajv (2020-12), Vitest, Playwright Test, MCP TS SDK stable API. MCP SDK v2 package `@modelcontextprotocol/server` hoặc v1 legacy nếu repo đang dùng; không mix API. Pin lockfile và document versions.

## 3. Planned source tree / trách nhiệm từng file
```text
src/
  index.ts                      # public SDK exports
  contracts.ts                  # config/knowledge/action/run types, generated or aligned schemas
  errors.ts                     # typed error codes, safe details
  config/load.ts                # validate YAML + env refs, normalize scope, no secrets returned
  security/policy.ts            # origin/path/action/context allowlist, default deny
  security/redact.ts            # fields, URL/query, evidence and log sanitization
  security/network-guard.ts     # block unauthorized navigations and nonapproved traffic policy
  auth/auth-manager.ts          # manual/auto/verify/clear, expires check
  auth/session-store.ts         # storageState/profile, scoped secure file storage
  browser/browser-manager.ts    # launch/attach, locks, cleanup ownership
  browser/tab-registry.ts       # context page event + popup correlation
  browser/frame-registry.ts     # frame ancestry, origin check, detached handling
  browser/readiness.ts          # bounded state stabilization, no fixed sleeps
  discovery/scanner-service.ts  # run/resume/cancel, facade
  discovery/frontier.ts         # BFS queue, dedup, budget, priorities
  discovery/url-normalizer.ts   # canonical keys, route hints, redact private tokens
  discovery/state-detector.ts   # normalized state fingerprint, active overlays and tabs
  discovery/dom-extractor.ts    # fixed DOM extractors, open shadow traversal
  discovery/aria-extractor.ts   # ARIA snapshot and semantic roles/names
  discovery/element-merger.ts   # merge by observed node identity, type/classification
  discovery/locator-generator.ts# candidate strategies, scoped templates, escaping
  discovery/locator-validator.ts# count, identity, scope, actionability metadata
  discovery/action-planner.ts   # candidates and policy decision; no arbitrary JS
  discovery/action-executor.ts  # attach listeners before action, enforce budget
  discovery/state-restorer.ts   # known safe route/replay, verification before sibling action
  discovery/explorers/menu.ts   # expand/collapse, tabs/accordion
  discovery/explorers/filter.ts # native/custom select, remote/virtual options
  discovery/explorers/table.ts  # headers, row key, row-action templates, pagination
  discovery/explorers/overlay.ts# modal/drawer/popup, restore
  discovery/explorers/scroll.ts # bounded scroll, lazy/virtualized data
  discovery/transition.ts       # action -> URL/state/tab observations
  knowledge/id.ts               # stable scope/page/state/element identifiers
  knowledge/registry.ts         # dedup, revision merge, provenance
  knowledge/writer.ts           # staged YAML, deterministic serialization, atomic publish
  knowledge/reader.ts           # safe YAML parsing, reference integrity
  knowledge/query.ts            # page/state/element lookup, ambiguity results
  knowledge/resolve.ts          # create Playwright Locator from structured selector only
  knowledge/diff.ts             # compare revisions; distinguish unseen vs missing
  persistence/journal.ts        # SQLite transactions, checkpoints, queue, run locks
  reporting/report.ts           # discovered/blocked/partial, metrics
  logging/logger.ts             # structured events, redact by default, stderr on MCP
  cli/main.ts                   # subcommands, exit codes
  mcp/server.ts                 # stdio facade, typed tools/resources
  mcp/tools.ts                  # calls same service, no policy override
  ai/enricher.ts                # optional aliases/candidate suggestions, off by default
config/ schemas/ tests/fixtures/ tests/unit/ tests/integration/ tests/e2e/
```
Actual names may follow existing repo convention; preserve responsibilities. Planned runtime directories `.wks/private/` (credentials/profile/journal, ignored), `knowledge/runs/<run-id>/` (immutable sanitized output), `knowledge/current/` (validated published snapshot or manifest pointer). Never place session data in knowledge.

## 4. Functional requirements
| ID | Requirement | Gate |
|---|---|---|
| FR01 | Manual login, persist state; optional automatic login | restart context and verify authenticated marker |
| FR02 | Provided URLs and discovery of approved same-scope routes | fixture discovers seeded and linked URL, rejects out-of-scope |
| FR03 | DOM + accessibility capture, titles, roles, labels, attributes | capture gold elements; hidden/disabled clearly annotated |
| FR04 | Locator generation and validation | every VERIFIED locator count=1 and same node |
| FR05 | New tabs/popups/iframe | event before action, parent transition saved, no wrong tab |
| FR06 | Dropdown/filter/tab/modal/table/pagination/search | typed component metadata, bounds and coverage reason |
| FR07 | Same URL state graph + restore | unique semantic states, deterministic replay and verify |
| FR08 | Queue/dedup/checkpoint/cancel/resume | no repeated infinite loop; recover after process restart |
| FR09 | YAML export, validate, version/diff | schema and cross-reference pass, atomic publication |
| FR10 | SDK + CLI + MCP | same run result structure, parity tests |
| FR11 | Logging/security | no known sensitive fixtures leak; no forbidden mutations |

## 5. Milestones / gates
| Phase | Implement | Deliverable / acceptance |
|---|---|---|
| M0 audit & setup | repo audit, ADR, config/contracts, package pin, fixture shell, lint/typecheck | install/build/check passes; current framework unchanged |
| M1 auth & browser | login manual/auto, verify/clear, profile lock, tab/frame lifecycle | fixture manual and automatic session reuse, expiry and popup tests |
| M2 passive discovery | URL queue, DOM/ARIA, metadata, locator validation, logging | scan seeds and approved links; golden fixture element inventory; no writes |
| M3 state exploration | policy, action planning, events, dropdown/table/modal/tab/pagination/scroll, state graph/restore | deterministic bounded scan fixture dynamic states; forbidden actions zero |
| M4 knowledge/journal | ID, persistence, checkpoint/resume, export, schema, cross refs, diff | stop/restart consistent results, invalid output never published |
| M5 SDK/CLI/MCP | public SDK, CLI commands, stdio tools, integration docs | same core; query resolves fixture locators without model; inspector smoke test |
| M6 hardening/pilot | adversarial fixtures, redaction, measurement, staging pilot when authorized | acceptance checklist and real evidence; report partial coverage; no unverified claims |

## 6. Runtime flow
1. Validate config, policy, scope, profile ownership, output path. Login verify; auth failure -> stop, no crawl.
2. Seed approved URLs; register context/page/frame events before navigation. For each queue item navigate/restore approved path, wait for stable semantic state.
3. Read DOM/ARIA metadata; generate candidates and verify exact identity; persist state and discovered candidate routes. Inspect only unless explicitly approved action.
4. Explore one approved action at a time, capture before/after, correlate popup and SPA navigation, enqueue new states, capture options/table templates. Restore parent and verify fingerprint before next sibling. Never replay uncertain mutation.
5. Checkpoint each state/action outcome in transaction, stop at budget/auth/policy boundaries, report all skipped/deferred.
6. Serialize staged YAML, validate schema + cross-ref + privacy, create checksum manifest, publish atomically; previous snapshot remains readable on failure.

## 7. Definition of done
See `docs/05_SECURITY_TEST_ACCEPTANCE.md`. Must show actual test logs and commands; coverage measured against labeled fixture and observed app scope. Scanner must not claim all possible states are covered. Real site pilot needs approved origins, role, readiness selectors and action policy supplied by user.
