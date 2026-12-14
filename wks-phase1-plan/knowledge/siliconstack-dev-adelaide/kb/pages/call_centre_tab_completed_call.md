# WeCRM
- URL: `/call-centre?tab=completed-call`
- Scanned: 2026-12-10T09:45:55.269Z · status: **partial** · verified locators: 39/48
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/core/version/latest`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/crc/uncomplete-count`, `/core/user-preset`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Call | button | primary |  | `page.getByRole("button", { name: "Call", exact: true })` |
| Dial | button | primary |  | `page.getByRole("button", { name: "Dial", exact: true })` |
| Close | button | primary |  | `page.getByRole("button", { name: "Close", exact: true })` |
| Download | button | disabled primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Overall | tab |  |  | `page.getByRole("tab", { name: "Overall", exact: true })` |
| Completed Calls | tab |  |  | `page.getByRole("tab", { name: "Completed Calls", exact: true })` |
| Pending Calls (17) | tab |  |  | `page.getByRole("tab", { name: "Pending Calls (17)", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Customer | columnheader |  |  | `page.getByRole("columnheader", { name: "Customer" })` |
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Completed Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Completed Date" })` |
| Completed By | columnheader |  |  | `page.getByRole("columnheader", { name: "Completed By" })` |

## Tables
1. columns: Customer | Name | Completed Date | Disposition | Completed By | Notes | Action
   - rows seen: 0, sortable: Customer, Name, Completed Date, Completed By, selection: false, pagination: false
   - row actions: none

## Tab: Overall
Open with: `page.getByRole("tab", { name: "Overall", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |

## Tab: Pending Calls (17)
Open with: `page.getByRole("tab", { name: "Pending Calls (17)", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search by Customer Name, Vin, Batch, Rego and Phone Number | text | max=150 |  | `page.getByPlaceholder("Search by Customer Name, Vin, Batch, Rego and Phone Number", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(0) /* POSITIONAL: 8 matches */` |
| combobox:div@main#2 | select |  |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 8 matches */` |
| combobox:div@main#3 | select |  |  | `page.locator(".ant-select").nth(2) /* POSITIONAL: 8 matches */` |
| combobox:div@main#4 | multiselect |  |  | `page.locator(".ant-select").nth(3) /* POSITIONAL: 8 matches */` |
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| combobox:div@main#5 | select |  |  | `page.locator(".ant-select").nth(4) /* POSITIONAL: 8 matches */` |
| combobox:div@main#6 | multiselect |  |  | `page.locator(".ant-select").nth(5) /* POSITIONAL: 8 matches */` |
| combobox:div@main#7 | multiselect |  |  | `page.locator(".ant-select").nth(6) /* POSITIONAL: 8 matches */` |
| Clear Filter | button |  |  | `page.getByRole("button", { name: "Clear Filter", exact: true })` |
| Priority | columnheader |  |  | `page.getByRole("columnheader", { name: "Priority" })` |
| Due Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Due Date" })` |
| Expiration Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Expiration Date" })` |
| Rescheduled Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Rescheduled Date" })` |
| combobox:div@main#8 | select |  |  | `page.locator(".ant-select").nth(7) /* POSITIONAL: 8 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(12) /* POSITIONAL: 13 matches */` |
Table columns: Priority | Customer | Batch | Reported Issue | Due Date | Expiration Date | Rescheduled Date | Disposition | Campaign Subcategory | Created By | Type | Status | Action | Action

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/crc/uncomplete-count` → 200 ?startDate&endDate
- GET `/core/user-preset` → 200 ?type
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/dealer/common/crc-dispositions` → 200
- GET `/marketing/crc/completed-calls/assignees` → 200 ?startDate&endDate
- GET `/marketing/crc/completed-calls/notifications` → 200 ?startDate&endDate
- GET `/marketing/crc/completed-calls` → 200 ?page&pageSize&fe&count
- GET `/marketing/crc/overall-call-effiency` → 200 ?type&startDate&endDate
- GET `/marketing/crc/representatives` → 200 ?type&startDate&endDate
- GET `/marketing/crc/summary/detail` → 200 ?startDate&endDate&types
- GET `/marketing/crc/completed-rate` → 200
- GET `/marketing/crc/summary` → 200 ?type&startDate&endDate
- GET `/core/organisations/informations` → 200
- GET `/marketing/crc/common/call-status` → 200
- GET `/marketing/crc/common/notification-names` → 200
- GET `/marketing/common/global-campaign-subcategories` → 200
- GET `/marketing/crc/manage-reps/dealer-agents` → 200 ?fe
- GET `/marketing/crc/representatives/active` → 200 ?page&pageSize&startDate&endDate&fe

## Warnings
- opener_no_overlay:button:filters@main
