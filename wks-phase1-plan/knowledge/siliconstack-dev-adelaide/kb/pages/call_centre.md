# WeCRM
- URL: `/call-centre`
- Scanned: 2026-12-10T09:44:55.865Z · status: **ok** · verified locators: 43/56
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/crc/uncomplete-count`, `/core/user-preset`, `/core/organisations/informations`, `/marketing/crc/summary`, `/marketing/crc/representatives`, `/marketing/crc/completed-rate`, `/marketing/crc/summary/detail`, `/marketing/crc/overall-call-effiency`, `/marketing/crc/active-notifications`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Call | button | primary |  | `page.getByRole("button", { name: "Call", exact: true })` |
| Dial | button | primary |  | `page.getByRole("button", { name: "Dial", exact: true })` |
| Close | button | primary |  | `page.getByRole("button", { name: "Close", exact: true })` |
| Manage Reps | button | primary |  | `page.getByRole("button", { name: "Manage Reps", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Overall | tab |  |  | `page.getByRole("tab", { name: "Overall", exact: true })` |
| Completed Calls | tab |  |  | `page.getByRole("tab", { name: "Completed Calls", exact: true })` |
| Pending Calls (17) | tab |  |  | `page.getByRole("tab", { name: "Pending Calls (17)", exact: true })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Manage Reps | link |  |  | `page.getByRole("link", { name: "Manage Reps", exact: true })` |
| Rep One | link |  |  | `page.getByRole("link", { name: "Rep One", exact: true })` |
| Rep Two | link |  |  | `page.getByRole("link", { name: "Rep Two", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Priority | columnheader |  |  | `page.getByRole("columnheader", { name: "Priority" })` |
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |

## Tables
1. columns: Priority | Name | Source | Batches | Assigned Rep | Progress | Priority | Name
   - rows seen: 4, sortable: Priority, Name, Priority, Name, selection: false, pagination: false
   - row actions: none

## Tab: Completed Calls
Open with: `page.getByRole("tab", { name: "Completed Calls", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Download | button | primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |
| Customer | columnheader |  |  | `page.getByRole("columnheader", { name: "Customer" })` |
| Completed Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Completed Date" })` |
| Completed By | columnheader |  |  | `page.getByRole("columnheader", { name: "Completed By" })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(3) /* POSITIONAL: 4 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(8) /* POSITIONAL: 9 matches */` |
Table columns: Customer | Name | Completed Date | Disposition | Completed By | Notes | Action

## Tab: Pending Calls (17)
Open with: `page.getByRole("tab", { name: "Pending Calls (17)", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search by Customer Name, Vin, Batch, Rego and Phone Number | text | max=150 |  | `page.getByPlaceholder("Search by Customer Name, Vin, Batch, Rego and Phone Number", { exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(0) /* POSITIONAL: 8 matches */` |
| combobox:div@main#2 | select |  |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 8 matches */` |
| combobox:div@main#3 | select |  |  | `page.locator(".ant-select").nth(2) /* POSITIONAL: 8 matches */` |
| combobox:div@main#4 | multiselect |  |  | `page.locator(".ant-select").nth(3) /* POSITIONAL: 8 matches */` |
| combobox:div@main#5 | select |  |  | `page.locator(".ant-select").nth(4) /* POSITIONAL: 8 matches */` |
| combobox:div@main#6 | multiselect |  |  | `page.locator(".ant-select").nth(5) /* POSITIONAL: 8 matches */` |
| combobox:div@main#7 | multiselect |  |  | `page.locator(".ant-select").nth(6) /* POSITIONAL: 8 matches */` |
| Clear Filter | button |  |  | `page.getByRole("button", { name: "Clear Filter", exact: true })` |
| Customer | columnheader |  |  | `page.getByRole("columnheader", { name: "Customer" })` |
| Due Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Due Date" })` |
| Expiration Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Expiration Date" })` |
| Rescheduled Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Rescheduled Date" })` |
| combobox:div@main#8 | select |  |  | `page.locator(".ant-select").nth(7) /* POSITIONAL: 8 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(12) /* POSITIONAL: 13 matches */` |
Table columns: Priority | Customer | Batch | Reported Issue | Due Date | Expiration Date | Rescheduled Date | Disposition | Campaign Subcategory | Created By | Type | Status | Action | Action

## Transitions
- Manage Reps → `/call-centre/manage-reps`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/crc/uncomplete-count` → 200 ?startDate&endDate
- GET `/core/user-preset` → 200 ?type
- GET `/core/organisations/informations` → 200
- GET `/marketing/crc/summary` → 200 ?type&startDate&endDate
- GET `/marketing/crc/representatives` → 200 ?type&startDate&endDate
- GET `/marketing/crc/completed-rate` → 200
- GET `/marketing/crc/summary/detail` → 200 ?startDate&endDate&types
- GET `/marketing/crc/overall-call-effiency` → 200 ?type&startDate&endDate
- GET `/marketing/crc/active-notifications` → 200 ?startDate&endDate
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/crc/completed-calls/assignees` → 200 ?startDate&endDate
- GET `/dealer/common/crc-dispositions` → 200
- GET `/marketing/crc/completed-calls/notifications` → 200 ?startDate&endDate
- GET `/marketing/crc/completed-calls` → 200 ?page&pageSize&fe
- GET `/marketing/crc/common/call-status` → 200
- GET `/marketing/crc/common/notification-names` → 200
- GET `/marketing/common/global-campaign-subcategories` → 200
- GET `/marketing/crc/manage-reps/dealer-agents` → 200 ?fe
- GET `/marketing/crc/representatives/active` → 200 ?page&pageSize&startDate&endDate&fe
- GET `/marketing/crc/manage-reps` → 200

## Warnings
- unverified_interactive:2
