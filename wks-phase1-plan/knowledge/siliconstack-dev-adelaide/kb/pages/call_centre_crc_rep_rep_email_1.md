# WeCRM
- URL: `/call-centre/crc-rep/{rep-email-1}`
- Scanned: 2026-12-10T10:18:25.862Z · status: **partial** · verified locators: 30/35
- Wait for: `.ant-spin-spinning` detached and GET `/marketing/common/trigger-departments`, `/marketing/common/cg-subcategories`, `/marketing/common/touchpoint-frequencies`, `/marketing/common/parts-family-codes`, `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/self/operations`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/version/latest`, `/core/user-preset`, `/marketing/crc/common/assignees`, `/marketing/crc/common/call-status`, `/marketing/crc/common/notification-names`, `/dealer/common/crc-dispositions`, `/marketing/crc/manage-reps/dealer-agents`, `/marketing/common/global-campaign-subcategories`, `/marketing/crc/representatives/summary`, `/notification-hub/notifications/ws-ticket`, `/marketing/crc/representatives/active`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search by Customer Name, Vin, Batch, Rego and Phone Number | text | max=150 |  | `page.getByPlaceholder("Search by Customer Name, Vin, Batch, Rego and Phone Number", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Re-Assign All | button | primary |  | `page.locator("[role=\"button\"],button").nth(3) /* POSITIONAL: 6 matches */` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Calls | tab |  |  | `page.getByRole("tab", { name: "Calls", exact: true })` |
| Batches | tab |  |  | `page.getByRole("tab", { name: "Batches", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Priority | columnheader |  |  | `page.getByRole("columnheader", { name: "Priority" })` |
| Customer | columnheader |  |  | `page.getByRole("columnheader", { name: "Customer" })` |
| Due Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Due Date" })` |
| Expiration Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Expiration Date" })` |
| Rescheduled Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Rescheduled Date" })` |

## Tables
1. columns: Priority | Customer | Batch | Reported Issue | Due Date | Expiration Date | Rescheduled Date | Disposition | Campaign Subcategory | Created By | Type | Status | Action | Action
   - rows seen: 0, sortable: Priority, Customer, Due Date, Expiration Date, Rescheduled Date, selection: false, pagination: false
   - row actions: none

## Tab: Batches
Open with: `page.getByRole("tab", { name: "Batches", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search by Batch Name, Customer Name, VIN | text | max=150 |  | `page.getByPlaceholder("Search by Batch Name, Customer Name, VIN", { exact: true })` |
| Unselect All | button | disabled |  | `page.getByRole("button", { name: "Unselect All", exact: true })` |
| Re-Assign Calls | button | disabled |  | `page.locator("[role=\"button\"],button").nth(7) /* POSITIONAL: 8 matches */` |
| checkbox:input@table-head | checkbox | disabled |  | `page.locator("input:not([type=hidden])").nth(8) /* POSITIONAL: 9 matches */` |
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Date Added | columnheader |  |  | `page.getByRole("columnheader", { name: "Date Added" })` |
Table columns: Priority | Name | Notification | Date Added | Progress | Action | Action

## API calls observed
- GET `/marketing/common/trigger-departments` → 200
- GET `/marketing/common/cg-subcategories` → 200 ?campaignCategoryId
- GET `/marketing/common/touchpoint-frequencies` → 200
- GET `/marketing/common/parts-family-codes` → 200
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/version/latest` → 200
- GET `/core/user-preset` → 200 ?type
- GET `/marketing/crc/common/assignees` → 200 ?userName
- GET `/marketing/crc/common/call-status` → 200
- GET `/marketing/crc/common/notification-names` → 200 ?userName
- PUT `/core/user-preset` → 200 body{type,preset}
- GET `/dealer/common/crc-dispositions` → 200
- GET `/marketing/crc/manage-reps/dealer-agents` → 200 ?fe
- GET `/marketing/common/global-campaign-subcategories` → 200
- GET `/marketing/crc/representatives/summary` → 200 ?userName&startDate&endDate
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/crc/representatives/active` → 200 ?page&pageSize&startDate&endDate&userName&fe
- GET `/marketing/crc/common/priorities` → 200
- GET `/marketing/crc/representatives/batches` → 200 ?page&pageSize&userName&fe
- GET `/marketing/crc/common/re-assignees` → 200 ?userName

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:3
