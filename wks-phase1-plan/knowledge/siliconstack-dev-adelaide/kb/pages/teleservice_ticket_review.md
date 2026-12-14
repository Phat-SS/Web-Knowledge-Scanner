# WeCRM
- URL: `/teleservice/ticket-review`
- Scanned: 2026-12-10T10:17:16.336Z · status: **partial** · verified locators: 39/58
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/teleservice/filters/teleservice-types`, `/teleservice/filters/reported-issues`, `/teleservice/filters/notification-types`, `/core/user-preset`, `/teleservice/tickets/feedbacks`, `/teleservice/filters/suppression-reasons`, `/teleservice/tickets`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| CBS | tab |  |  | `page.getByRole("tab", { name: "CBS", exact: true })` |
| CCM | tab |  |  | `page.getByRole("tab", { name: "CCM", exact: true })` |
| BAT | tab |  |  | `page.getByRole("tab", { name: "BAT", exact: true })` |
| TYRE | tab |  |  | `page.getByRole("tab", { name: "TYRE", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Notification Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Notification Type" })` |
| Booking Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Booking Date" })` |
| RO Close Date | columnheader |  |  | `page.getByRole("columnheader", { name: "RO Close Date" })` |
| Creation Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Creation Date" })` |

## Tables
1. columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN
   - rows seen: 0, sortable: Creation Date, Notification Type, Booking Date, RO Close Date, Creation Date, selection: false, pagination: false
   - row actions: none

## Tab: CCM
Open with: `page.getByRole("tab", { name: "CCM", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Notification Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Notification Type" })` |
| Booking Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Booking Date" })` |
| RO Close Date | columnheader |  |  | `page.getByRole("columnheader", { name: "RO Close Date" })` |
| Creation Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Creation Date" })` |
Table columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN
Table columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN

## Tab: BAT
Open with: `page.getByRole("tab", { name: "BAT", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Notification Type | columnheader |  |  | `page.locator("th:has(:text-is(\"Notification Type\"))").nth(1) /* POSITIONAL: 3 matches */` |
| Booking Date | columnheader |  |  | `page.locator("th:has(:text-is(\"Booking Date\"))").nth(1) /* POSITIONAL: 3 matches */` |
| RO Close Date | columnheader |  |  | `page.locator("th:has(:text-is(\"RO Close Date\"))").nth(1) /* POSITIONAL: 3 matches */` |
| Creation Date | columnheader |  |  | `page.locator("th:has(:text-is(\"Creation Date\"))").nth(3) /* POSITIONAL: 6 matches */` |
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Notification Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Notification Type" })` |
| Booking Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Booking Date" })` |
| RO Close Date | columnheader |  |  | `page.getByRole("columnheader", { name: "RO Close Date" })` |
| Creation Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Creation Date" })` |
Table columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN
Table columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN
Table columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN

## Tab: TYRE
Open with: `page.getByRole("tab", { name: "TYRE", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Notification Type | columnheader |  |  | `page.locator("th:has(:text-is(\"Notification Type\"))").nth(1) /* POSITIONAL: 4 matches */` |
| Booking Date | columnheader |  |  | `page.locator("th:has(:text-is(\"Booking Date\"))").nth(1) /* POSITIONAL: 4 matches */` |
| RO Close Date | columnheader |  |  | `page.locator("th:has(:text-is(\"RO Close Date\"))").nth(1) /* POSITIONAL: 4 matches */` |
| Creation Date | columnheader |  |  | `page.locator("th:has(:text-is(\"Creation Date\"))").nth(3) /* POSITIONAL: 8 matches */` |
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Notification Type | columnheader |  |  | `page.locator("th:has(:text-is(\"Notification Type\"))").nth(2) /* POSITIONAL: 4 matches */` |
| Booking Date | columnheader |  |  | `page.locator("th:has(:text-is(\"Booking Date\"))").nth(2) /* POSITIONAL: 4 matches */` |
| RO Close Date | columnheader |  |  | `page.locator("th:has(:text-is(\"RO Close Date\"))").nth(2) /* POSITIONAL: 4 matches */` |
| Creation Date | columnheader |  |  | `page.locator("th:has(:text-is(\"Creation Date\"))").nth(5) /* POSITIONAL: 8 matches */` |
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Notification Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Notification Type" })` |
| Booking Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Booking Date" })` |
| RO Close Date | columnheader |  |  | `page.getByRole("columnheader", { name: "RO Close Date" })` |
| Creation Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Creation Date" })` |
Table columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN
Table columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN
Table columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN
Table columns: Creation Date | VIN | Reported Issue | Notification Type | Booking Date | RO Close Date | Outcome | Suppression Reason | Tag | Creation Date | VIN

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/teleservice/filters/teleservice-types` → 200
- GET `/teleservice/filters/reported-issues` → 200 ?teleserviceType
- GET `/teleservice/filters/notification-types` → 200 ?teleserviceType
- GET `/core/user-preset` → 204 ?type
- GET `/teleservice/tickets/feedbacks` → 200
- GET `/teleservice/filters/suppression-reasons` → 200
- GET `/teleservice/tickets` → 200 ?page&pageSize&teleserviceType&fe
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:1
