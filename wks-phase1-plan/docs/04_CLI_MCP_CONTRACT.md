# 04 — CLI, SDK and MCP interface

All interfaces call same ScannerService and KnowledgeReader; CLI JSON output option; no duplicated logic. MVP local stdio MCP process owns its browser and journal; other process same profile returns PROFILE_BUSY. For ongoing work across calls, scan_start returns runId and worker runs inside living MCP host process; status/cancel available while host alive; if host closes checkpoint and resume next session, no promise of background continuation. CLI scan synchronous by default; Ctrl+C cancellation checkpoint. No remote MCP endpoint required.

## CLI commands (implementation target)
| Command | Purpose |
|---|---|
| `wks auth login --config FILE --mode manual` | headed login and persist |
| `wks auth login --config FILE --mode auto` | login with local secret refs |
| `wks auth verify --config FILE` | verify stored state |
| `wks auth clear --config FILE` | explicit remove scoped secret state |
| `wks scan --config FILE [--seed URL]` | scan allowed seeds; override cannot expand scope |
| `wks scan --config FILE --resume RUN_ID` | resume checkpoint |
| `wks scan --config FILE --incremental` | compare current known states |
| `wks report --run RUN_ID` | report complete/partial/errors |
| `wks validate --knowledge DIR` | schema/references/privacy |
| `wks search --knowledge DIR --page PAGE --name NAME` | exact and aliases |
| `wks diff --from DIR --to DIR` | semantic diff |
| `wks mcp --config FILE` | stdio MCP facade |

Exit: 0 success (within scope; report still indicates blocked candidates), 2 invalid config/schema, 3 auth required, 4 partial/limit/cancel, 5 runtime error, 6 policy/profile conflict. Structured result `status`, `runId?`, `code?`, `message`, `details` sanitized. Partial can be valid published bundle, `report.status: partial`; failed validation cannot publish. No token in CLI args/log.

## SDK interfaces (contract, not compiled implementation)
```ts
interface ScannerService {
  login(input: {mode: 'manual'|'auto'}): Promise<AuthResult>;
  verifyAuth(): Promise<AuthResult>;
  startScan(input: {seedUrls?: string[]; incremental?: boolean}): Promise<{runId:string}>;
  resume(runId: string): Promise<{runId:string}>;
  status(runId: string): Promise<RunStatus>;
  cancel(runId: string): Promise<RunStatus>;
}
```
`AuthResult` discriminated success/pending/failed, `RunStatus` queued/running/complete/partial/failed/cancelled; both with typed error and sanitized details. Provide `waitForRun` helper; SDK service constructed from validated config. `openKnowledge`, `findElements`, `getPage`, `getState`, `getTransitions`, `resolveLocator` read APIs. No SDK method returns credentials or raw arbitrary script executor.

## Custom MCP tool contracts
| Name | Input | Result |
|---|---|---|
| wks_auth_begin | mode enum | challenge/status; manual browser local |
| wks_auth_status | challengeId? | pending/verified/auth_required |
| wks_scan_start | seedUrls? incremental? | runId/status |
| wks_scan_status | runId | progress counts, limits, skipped summary |
| wks_scan_cancel | runId | checkpoint status |
| wks_scan_resume | runId | runId/status |
| wks_get_report | runId | sanitized report |
| wks_search_knowledge | pageId?, stateId?, name, limit (max 50) | candidates with IDs and status |
| wks_get_state | stateId | sanitized state and elements, paged if large |
| wks_get_element | elementId | locator candidates and scope |
| wks_get_transitions | stateId | observed destinations/blocked edges |
| wks_validate | none | current bundle validation |

Inputs schema validate, no arbitrary URL outside config; no password as tool arg; no arbitrary path access, command, click or eval. Read-only query resources `wks://knowledge/index` and `wks://knowledge/state/{id}` optional. Tool result must say partial/ambiguous, not claim success on absence. stdout reserved for MCP protocol, all logging stderr. SDK v2 stable package `@modelcontextprotocol/server` use documented `serveStdio` or compatible pinned v1 legacy API; run MCP Inspector smoke test. Config example generic host, adapt to Codex TOML/Claude CLI host format and absolute paths. Official Playwright MCP/Chrome DevTools MCP debug separately; custom MCP wraps business logic and guarantees policy, official raw tools alone do not.
