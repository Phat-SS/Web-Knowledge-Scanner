# WeCRM
- URL: `/customers/customer-list/2339633/details`
- Scanned: 2026-12-10T10:40:33.428Z · status: **ok** · verified locators: 77/93
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/ws-ticket`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/dealer/merge-customers/%7Bn%7D`, `/dealer/common/crc-dispositions`, `/task-management/task/customers/%7Bn%7D/count`, `/marketing/crc/representatives/customers/%7Bn%7D/count`, `/core/common/opt-out-categories-by-tenant`, `/dealer/customers/%7Bn%7D/detail`, `/core/common/countries`, `/core/common/state`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| First Name | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"First Name\"]) input:not([type=hidden])")` |
| Last Name | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Last Name\"]) input:not([type=hidden])")` |
| DMS ID | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"DMS ID\"]) input:not([type=hidden])")` |
| Customer Type | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Customer Type\"]) input:not([type=hidden])")` |
| Business Name | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Business Name\"]) input:not([type=hidden])")` |
| combobox:div@card | select |  |  options(3): Mr, Ms, Mrs | `page.locator(".ant-select").nth(0) /* POSITIONAL: 7 matches */` |
| combobox:div@card#2 | select |  |  options(3): Male, Female, Other | `page.locator(".ant-select").nth(1) /* POSITIONAL: 7 matches */` |
| Birthday | text |  |  | `page.locator(".ant-form-item:has(label[title=\"Birthday\"]) input:not([type=hidden])")` |
| Email | text | max=150 |  | `page.locator("input[name=\"email\"]")` |
| combobox:div@card#3 | select |  |  options(3): Mobile, Home, Work | `page.locator(".ant-select").nth(2) /* POSITIONAL: 7 matches */` |
| Mobile | text | max=16 |  | `page.locator("input[name=\"mobilePhone\"]")` |
| Home | text | max=16 |  | `page.locator(".ant-form-item:has(label[title=\"Home\"]) input:not([type=hidden])")` |
| Work | text | max=16 |  | `page.locator(".ant-form-item:has(label[title=\"Work\"]) input:not([type=hidden])")` |
| Mail Address | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Mail Address\"]) input:not([type=hidden])")` |
| Latest Job Zone State | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Latest Job Zone State\"]) input:not([type=hidden])")` |
| Latest Job Zone Code | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Latest Job Zone Code\"]) input:not([type=hidden])")` |
| combobox:div@card#4 | select |  |  options(6): Việt Nam, Singapore, New Zealand, Jordan, Indonesia, Australia | `page.locator(".ant-select").nth(3) /* POSITIONAL: 7 matches */` |
| combobox:div@card#5 | select |  |  options(8+): Australian Capital Territory, New South Wales, Northern Territory, Queensland, South Australia, Tasmania, Victoria, Western Australia | `page.locator(".ant-select").nth(4) /* POSITIONAL: 7 matches */` |
| combobox:div@card#6 | select | disabled |  | `page.locator(".ant-select").nth(5) /* POSITIONAL: 7 matches */` |
| combobox:div@card#7 | select | disabled |  | `page.locator(".ant-select").nth(6) /* POSITIONAL: 7 matches */` |
| Notes | textarea | max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Notes\"]) textarea")` |
| DMS Notes | textarea | disabled max=255 |  | `page.locator(".ant-form-item:has(label[title=\"DMS Notes\"]) textarea")` |
| Facebook | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Facebook\"]) input:not([type=hidden])")` |
| Twitter | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Twitter\"]) input:not([type=hidden])")` |
| Instagram | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Instagram\"]) input:not([type=hidden])")` |
| Google | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Google\"]) input:not([type=hidden])")` |
| DMS Inserted On | text | disabled |  | `page.locator(".ant-form-item:has(label[title=\"DMS Inserted On\"]) input:not([type=hidden])")` |
| DMS Last Updated On | text | disabled |  | `page.locator(".ant-form-item:has(label[title=\"DMS Last Updated On\"]) input:not([type=hidden])")` |
| Internal ID | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Internal ID\"]) input:not([type=hidden])")` |
| Created on | text | disabled |  | `page.locator(".ant-form-item:has(label[title=\"Created on\"]) input:not([type=hidden])")` |
| Created By | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Created By\"]) input:not([type=hidden])")` |
| Modified On | text | disabled |  | `page.locator(".ant-form-item:has(label[title=\"Modified On\"]) input:not([type=hidden])")` |
| Modified By | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Modified By\"]) input:not([type=hidden])")` |
| Source | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Source\"]) input:not([type=hidden])")` |
| DMS Entry Date | text | disabled |  | `page.locator(".ant-form-item:has(label[title=\"DMS Entry Date\"]) input:not([type=hidden])")` |
| DMS Provider | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"DMS Provider\"]) input:not([type=hidden])")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Merge Entity | button | primary |  | `page.getByRole("button", { name: "Merge Entity", exact: true })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Overview | tab |  |  | `page.getByRole("tab", { name: "Overview", exact: true })` |
| Details | tab |  |  | `page.getByRole("tab", { name: "Details", exact: true })` |
| History | tab |  |  | `page.getByRole("tab", { name: "History", exact: true })` |
| Vehicles | tab |  |  | `page.getByRole("tab", { name: "Vehicles", exact: true })` |
| Change Log | tab |  |  | `page.getByRole("tab", { name: "Change Log", exact: true })` |
| Upcoming Activities (0) | tab |  |  | `page.getByRole("tab", { name: "Upcoming Activities (0)", exact: true })` |

## Tables
1. columns: Communication Preferences (Checked for allow and unchecked for not allow) | Email | SMS | Phone | WhatsApp
   - rows seen: 10, sortable: none, selection: false, pagination: false
   - row actions: none
2. columns: Dms ID | Merge Entity Name | Merge Date | Performed By | Action
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none

## Tab: Overview
Open with: `page.getByRole("tab", { name: "Overview", exact: true })`

## Tab: History
Open with: `page.getByRole("tab", { name: "History", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@main | multiselect |  |  | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@main#2 | multiselect |  |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |

## Tab: Vehicles
Open with: `page.getByRole("tab", { name: "Vehicles", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Add Vehicle | button | primary |  | `page.getByRole("button", { name: "Add Vehicle", exact: true })` |
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Tab: Change Log
Open with: `page.getByRole("tab", { name: "Change Log", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
Table columns: What Changed | Event | Change Details | Performed By

## Tab: Upcoming Activities (0)
Open with: `page.getByRole("tab", { name: "Upcoming Activities (0)", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| radio:input@main | radio |  |  | `page.locator("input:not([type=hidden])").nth(5) /* POSITIONAL: 7 matches */` |
| radio:input@main#2 | radio |  |  | `page.locator("input:not([type=hidden])").nth(6) /* POSITIONAL: 7 matches */` |
| Created At | columnheader |  |  | `page.getByRole("columnheader", { name: "Created At" })` |
| Expiration Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Expiration Date" })` |
| Rescheduled Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Rescheduled Date" })` |
| Disposition | columnheader |  |  | `page.getByRole("columnheader", { name: "Disposition" })` |
| Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Type" })` |
| Status | columnheader |  |  | `page.getByRole("columnheader", { name: "Status" })` |
| Task ID | columnheader |  |  | `page.getByRole("columnheader", { name: "Task ID" })` |
| Task Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Task Name" })` |
| Assignee | columnheader |  |  | `page.getByRole("columnheader", { name: "Assignee" })` |
| Created Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Created Date" })` |
| Due Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Due Date" })` |
Table columns: What Changed | Event | Change Details | Performed By
Table columns: Vehicle Information | Batch | Created At | Expiration Date | Rescheduled Date | Disposition | Type | Status | Action | Action
Table columns: Task ID | Task Name | Assignee | Created Date | Due Date

## API calls observed
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&_ee&_et&tfd&ae&epn.percent_scrolled&dr
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/dealer/merge-customers/%7Bn%7D` → 200 ?page&pageSize
- GET `/dealer/common/crc-dispositions` → 200
- GET `/task-management/task/customers/%7Bn%7D/count` → 200
- GET `/marketing/crc/representatives/customers/%7Bn%7D/count` → 200
- GET `/core/common/opt-out-categories-by-tenant` → 200
- GET `/dealer/customers/%7Bn%7D/detail` → 200
- GET `/core/common/countries` → 200
- GET `/core/common/state` → 200 ?fe
- GET `/dealer/customers/%7Bn%7D/overview` → 200
- GET `/dealer/customers/%7Bn%7D/history` → 200 ?page&pageSize&count
- GET `/dealer/common/customers/%7Bn%7D/vehicles` → 200
- GET `/dealer/common/notifications` → 200
- GET `/dealer/vehicles` → 200 ?customerId
- GET `/vehicle/common/vehicle-makes` → 200
- GET `/vehicle/common/vehicle-models` → 200
- GET `/dealer/vehicles/%7Bn%7D` → 200 ?customerId
- GET `/dealer/common/customers/events` → 200 ?customerId
- GET `/dealer/common/customers/users` → 200 ?customerId
- GET `/dealer/customers/audit-logs/%7Bn%7D` → 200 ?page&pageSize
- GET `/marketing/crc/representatives/customers/%7Bn%7D` → 200 ?page&pageSize
- GET `/task-management/task/customers/%7Bn%7D` → 200 ?page&pageSize
- GET `/task-management/common/assigned-users` → 200

## Warnings
- unverified_interactive:12
