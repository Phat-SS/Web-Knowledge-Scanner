# 03 — Knowledge Base YAML contract

Public output = bundle directory. `index.yaml` is manifest; `pages/*.yaml` page registry; `states/*.yaml` elements and component metadata; `transitions.yaml` graph; `report.yaml` status, limits, skipped and errors. A file is validated against `schemas/knowledge.schema.json` by `kind`. Examples are synthetic; not scanned website. Use YAML 1.2 safe parser, disable custom tags, bound aliases/size, reject duplicate keys, no executable selectors. Stable ordering, UTF-8, deterministic keys; date/time strings ISO UTC; YAML null explicit for unavailable XPath. Each document has schemaVersion and kind. Scope in index; IDs globally unique within bundle and persistent by scope.

## Identifier & versioning
- scope = app/environment/role/locale/account alias (no emails); do not merge permissions across scopes.
- pageId from normalized route registry, with persisted stable slug + hash when collision; route aliases explicit.
- stateId stable registry keyed by fingerprint (hash + collision check), human-readable slug; component graph refers state ID.
- elementId stable persisted semantic key scoped to state and verified identity; slug collisions resolved by stable container/attributes, never arbitrary index. On UI rename preserve ID only with verified identity, else new ID and possible supersedes relation. Locator candidates have strategy/value/role/name/exact/status/count/reason, optional scope inherited from element, preferredLocatorId only VERIFIED. `observedAt` and revision/provenance. Do not use coordinates or snapshot ref as locator.
- `observedAt` is time of actual capture, `revision` increments on semantic diff. No automatic delete on partial scan. A published bundle is immutable; `current` is atomic pointer/manifest replacement (Windows-safe via atomic file rename, not directory symlink requirement). Stage and verify every file before switch, checksum manifest sidecar generated after validation; reject path traversal/symlink escape; one writer lock per scope.

## Cross-reference validation (in addition to JSON Schema)
All IDs unique by kind; index paths relative inside bundle; every page.stateIds exists and belongs to page; every state.pageId exists; every transition source/destination exists unless destination null for blocked/failed; source element exists in fromState; `preferredLocatorId` belongs to element and VERIFIED/count=1; VERIFIED requires observed matching identity (runtime evidence); dropdown/table component references local elements; no dangling row template or frame scope; `report.runId` matches index. Enforce scope and privacy. Check all referenced files listed exactly once. Reject invalid and do not publish. Runtime validator should distinguish schema valid vs independently observed verified.

## Code consumption (target SDK)
```ts
import { openKnowledge, resolveLocator } from '@wks/core';
const kb = await openKnowledge('knowledge/current');
const match = kb.findElements({ pageId: 'customers.list', stateId: 'customers.list.default', name: 'Add New' });
if (match.length !== 1) throw new Error('AMBIGUOUS_OR_MISSING');
const locator = await resolveLocator(page, match[0]); // build scoped locator and revalidate live identity
```
SDK must not automatically click; caller owns execution later. `findElements` exact ID/name/alias and bounded candidates; return ambiguity, no silent best match. For table action template require explicit row key, validate uniquely. Bot reads MCP `wks_search_knowledge`, `wks_get_state`, `wks_get_element`, `wks_get_transitions` or YAML directly. Return compact candidate metadata and evidence status; no raw session.
