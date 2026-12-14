# Create New Lead
- URL: `/lead-management/create-by-vn`
- Scanned: 2026-12-10T09:49:08.415Z · status: **partial** · verified locators: 40/82
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/notification-hub/notifications/ws-ticket`, `/vehicle/common/vehicle-makes`, `/lms/common/sales-owner`, `/lms/common/score`, `/lms/common/source`, `/lms/common/type`, `/lms/common/general`, `/core/common/countries`, `/lms/common/products`, `/lms/common/stage`, `/core/common/state`, `/report/report-list`, `/lms/leads/list-view`
- Headings: Create New Lead

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| All | radio |  |  | `page.getByLabel("All", { exact: true })` |
| Qualified | radio |  |  | `page.getByLabel("Qualified", { exact: true })` |
| Unqualified | radio |  |  | `page.getByLabel("Unqualified", { exact: true })` |
| Won | radio |  |  | `page.getByLabel("Won", { exact: true })` |
| Lost | radio |  |  | `page.getByLabel("Lost", { exact: true })` |
| checkbox:input@table-head | checkbox | disabled |  | `page.locator("input:not([type=hidden])").nth(13) /* POSITIONAL: 50 matches */` |
| Email | text | max=255 |  | **NO UNIQUE LOCATOR** |
| Phone Number | text | required max=12 |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead | select | required |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#2 | select |  |  | **NO UNIQUE LOCATOR** |
| First Name | text | required max=255 |  | **NO UNIQUE LOCATOR** |
| Last Name | text | max=255 |  | **NO UNIQUE LOCATOR** |
| Date of Birth | text |  |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#3 | select |  |  | **NO UNIQUE LOCATOR** |
| Identification Number | text | max=20 |  | **NO UNIQUE LOCATOR** |
| Identification Issue Date | text |  |  | **NO UNIQUE LOCATOR** |
| Identification Expiry Date | text |  |  | **NO UNIQUE LOCATOR** |
| Identification Place of Issue | text | max=100 |  | `page.getByPlaceholder("Add Note", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@dialog:Create_New_Lead#4 | select | required |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#5 | select | required |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#6 | select | required |  | **NO UNIQUE LOCATOR** |
| Address | text | max=255 |  | **NO UNIQUE LOCATOR** |
| Legal Name | text | max=255 |  | **NO UNIQUE LOCATOR** |
| Tax Number | text | max=20 |  | **NO UNIQUE LOCATOR** |
| Address | text | max=255 |  | **NO UNIQUE LOCATOR** |
| Name | text | max=255 |  | **NO UNIQUE LOCATOR** |
| Phone Number | text | max=19 |  | **NO UNIQUE LOCATOR** |
| Email | text | max=100 |  | **NO UNIQUE LOCATOR** |
| Address | text | max=255 |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#7 | select | required |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#8 | select | required |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#9 | select |  |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#10 | select |  |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#11 | select |  |  | **NO UNIQUE LOCATOR** |
| Preferences | textarea | max=100 |  | `page.getByPlaceholder("Add Note", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| Increase Value | number |  |  | `page.locator("[aria-label=\"Increase Value\"]").nth(0) /* POSITIONAL: 2 matches */` |
| Decrease Value | number | disabled |  | `page.locator("[aria-label=\"Decrease Value\"]").nth(0) /* POSITIONAL: 2 matches */` |
| Budget from | number |  |  | **NO UNIQUE LOCATOR** |
| Increase Value | number |  |  | `page.locator("[aria-label=\"Increase Value\"]").nth(1) /* POSITIONAL: 2 matches */` |
| Decrease Value | number | disabled |  | `page.locator("[aria-label=\"Decrease Value\"]").nth(1) /* POSITIONAL: 2 matches */` |
| Budget to | number |  |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#12 | select | required |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#13 | select | required |  | **NO UNIQUE LOCATOR** |
| Enquiry Date | text | required |  | **NO UNIQUE LOCATOR** |
| Expected Purchase Date | text | required |  | **NO UNIQUE LOCATOR** |
| Sales Owner | text | required disabled max=150 |  | **NO UNIQUE LOCATOR** |
| combobox:div@dialog:Create_New_Lead#14 | select |  |  | **NO UNIQUE LOCATOR** |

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
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Create | button | primary |  | `page.getByRole("button", { name: "Create", exact: true })` |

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

## Tables
1. columns: Lead | Vehicle | Lead Status | Stage | Lead Type | Lead Score | Sales Owner | Enquiry Date | Updated Date | Action | Action
   - rows seen: 0, sortable: Lead, Vehicle, Lead Status, Lead Type, Lead Score, Sales Owner, Enquiry Date, Updated Date, selection: true, pagination: false
   - row actions: none

## Transitions
- Create New → `/lead-management`
- Filters → `/lead-management`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/vehicle/common/vehicle-makes` → 200 ?fe
- GET `/lms/common/sales-owner` → 200
- GET `/lms/common/score` → 200 ?fe
- GET `/lms/common/source` → 200
- GET `/lms/common/type` → 200 ?fe
- GET `/lms/common/general` → 200 ?fe&Brand
- GET `/core/common/countries` → 200
- GET `/lms/common/products` → 200 ?fe
- GET `/lms/common/stage` → 200
- GET `/core/common/state` → 200 ?fe
- GET `/report/report-list` → 200
- GET `/lms/leads/list-view` → 200 ?page&pageSize
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}

## Warnings
- select_unlocatable:combobox:div@dialog:Create_New_Lead
- select_unlocatable:combobox:div@dialog:Create_New_Lead#2
- select_unlocatable:combobox:div@dialog:Create_New_Lead#3
- select_unlocatable:combobox:div@dialog:Create_New_Lead#4
- select_unlocatable:combobox:div@dialog:Create_New_Lead#5
- select_unlocatable:combobox:div@dialog:Create_New_Lead#6
- select_unlocatable:combobox:div@dialog:Create_New_Lead#7
- select_unlocatable:combobox:div@dialog:Create_New_Lead#8
- select_unlocatable:combobox:div@dialog:Create_New_Lead#9
- select_unlocatable:combobox:div@dialog:Create_New_Lead#10
- select_unlocatable:combobox:div@dialog:Create_New_Lead#11
- select_unlocatable:combobox:div@dialog:Create_New_Lead#12
- select_unlocatable:combobox:div@dialog:Create_New_Lead#13
- select_unlocatable:combobox:div@dialog:Create_New_Lead#14
- menu_probe_failed:button:caret_down@main
- unverified_interactive:42
