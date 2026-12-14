# WeCRM
- URL: `/lead-management`
- Scanned: 2026-12-10T09:48:37.616Z · status: **partial** · verified locators: 37/38
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/notification-hub/notifications/ws-ticket`, `/lms/common/stage`, `/lms/common/source`, `/lms/common/sales-owner`, `/lms/common/score`, `/lms/common/general`, `/lms/common/type`, `/lms/common/products`, `/report/report-list`, `/lms/leads/list-view`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| All | radio |  |  | `page.getByLabel("All", { exact: true })` |
| Qualified | radio |  |  | `page.getByLabel("Qualified", { exact: true })` |
| Unqualified | radio |  |  | `page.getByLabel("Unqualified", { exact: true })` |
| Won | radio |  |  | `page.getByLabel("Won", { exact: true })` |
| Lost | radio |  |  | `page.getByLabel("Lost", { exact: true })` |
| checkbox:input@table-head | checkbox | disabled |  | `page.locator("input:not([type=hidden])").nth(13) /* POSITIONAL: 14 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | disabled |  | `page.getByRole("button", { name: "download Export", exact: true })` |
| Create New | button | primary |  | `page.getByRole("button", { name: "Create New", exact: true })` |
| caret-down | button | primary |  | `page.getByRole("button", { name: "caret-down" })` |
| Stage | button | primary |  | `page.getByRole("button", { name: "Stage", exact: true })` |
| Status | button |  |  | `page.getByRole("button", { name: "Status", exact: true })` |
| Assign All Leads | button | primary |  | `page.getByRole("button", { name: "Assign All Leads", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Lead | columnheader |  |  | `page.locator("th:has(:text-is(\"Lead\"))")` |
| Vehicle | columnheader |  |  | `page.getByRole("columnheader", { name: "Vehicle" })` |
| Lead Status | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead Status" })` |
| Lead Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead Type" })` |
| Lead Score | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead Score" })` |
| Sales Owner | columnheader |  |  | `page.getByRole("columnheader", { name: "Sales Owner" })` |
| Enquiry Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Enquiry Date" })` |
| Updated Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Updated Date" })` |

Menu **caret-down** items: Import File

## Tables
1. columns: Lead | Vehicle | Lead Status | Stage | Lead Type | Lead Score | Sales Owner | Enquiry Date | Updated Date | Action | Action
   - rows seen: 0, sortable: Lead, Vehicle, Lead Status, Lead Type, Lead Score, Sales Owner, Enquiry Date, Updated Date, selection: true, pagination: false
   - row actions: none

## Transitions
- Create New → `/lead-management/create-by-vn`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/lms/common/stage` → 200
- GET `/lms/common/source` → 200
- GET `/lms/common/sales-owner` → 200
- GET `/lms/common/score` → 200 ?fe
- GET `/lms/common/general` → 200 ?fe&Brand
- GET `/lms/common/type` → 200 ?fe
- GET `/lms/common/products` → 200 ?fe
- GET `/report/report-list` → 200
- GET `/lms/leads/list-view` → 200 ?page&pageSize
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:1
