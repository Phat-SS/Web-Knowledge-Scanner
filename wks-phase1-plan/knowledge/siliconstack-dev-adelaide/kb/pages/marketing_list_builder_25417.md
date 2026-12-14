# 0
- URL: `/marketing/list-builder/25417`
- Scanned: 2026-12-10T10:20:10.662Z · status: **ok** · verified locators: 67/91
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/query-preset/dealer-template`, `/marketing/list-builders/%7Bn%7D/status`, `/marketing/list-builders/%7Bn%7D`, `/marketing/list-builders/%7Bn%7D/overview`, `/marketing/list-builders/%7Bn%7D/contact-of-list`, `/notification-hub/notifications/ws-ticket`
- Headings: 0

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@card | select |  |  options(2): View by Percentage, View by Count Number | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| Search by Customers name, VIN, REGO, SMS, Email. | text | disabled max=150 |  | `page.getByPlaceholder("Search by Customers name, VIN, REGO, SMS, Email.", { exact: true })` |
| Email Status | select |  |  options(6): All, Contactable, No Contact, Invalid, Unsubscribed, Unknown | `page.locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Email Status\"))")` |
| Phone Status | select |  |  options(6): All, Contactable, No Contact, Invalid, Unsubscribed, Unknown | `page.locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Phone Status\"))")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | disabled |  | `page.getByRole("button", { name: "download Export", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Contact List | tab |  |  | `page.getByRole("tab", { name: "Contact List", exact: true })` |
| Change Log | tab |  |  | `page.getByRole("tab", { name: "Change Log", exact: true })` |
| Build View | tab |  |  | `page.getByRole("tab", { name: "Build View", exact: true })` |
| Queue Report | tab |  |  | `page.getByRole("tab", { name: "Queue Report", exact: true })` |

## Tab: Change Log
Open with: `page.getByRole("tab", { name: "Change Log", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@card#2 | multiselect |  |  | `page.locator(".ant-select").nth(3) /* POSITIONAL: 6 matches */` |
| combobox:div@card#3 | multiselect |  |  | `page.locator(".ant-select").nth(4) /* POSITIONAL: 6 matches */` |
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| combobox:div@card#4 | select |  |  | `page.locator(".ant-select").nth(5) /* POSITIONAL: 6 matches */` |
Table columns: What Changed | Event | Change Details | Performed By

## Tab: Build View
Open with: `page.getByRole("tab", { name: "Build View", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search fields across entities… | text | max=150 |  | `page.getByPlaceholder("Search fields across entities…", { exact: true })` |
| Customer 4/38 | menuitem |  |  | `page.getByRole("menuitem", { name: "Customer 4/38" })` |
| Vehicle 2/74 | menuitem |  |  | `page.getByRole("menuitem", { name: "Vehicle 2/74" })` |
| Repair order 0/27 | menuitem |  |  | `page.getByRole("menuitem", { name: "Repair order 0/27" })` |
| Deal 0/23 | menuitem |  |  | `page.getByRole("menuitem", { name: "Deal 0/23" })` |
| Appointment 0/19 | menuitem |  |  | `page.getByRole("menuitem", { name: "Appointment 0/19" })` |
| Latest Package 0/7 | menuitem |  |  | `page.getByRole("menuitem", { name: "Latest Package 0/7" })` |
| Notification 0/20 | menuitem |  |  | `page.getByRole("menuitem", { name: "Notification 0/20" })` |
| Activity 0/9 | menuitem |  |  | `page.getByRole("menuitem", { name: "Activity 0/9" })` |
| Activity count 0/5 | menuitem |  |  | `page.getByRole("menuitem", { name: "Activity count 0/5" })` |
| Loyalty 0/8 | menuitem |  |  | `page.getByRole("menuitem", { name: "Loyalty 0/8" })` |
| Current Date 0/5 | menuitem |  |  | `page.getByRole("menuitem", { name: "Current Date 0/5" })` |
| Survey 0/6 | menuitem |  |  | `page.getByRole("menuitem", { name: "Survey 0/6" })` |
| Teleservice 0/11 | menuitem |  |  | `page.getByRole("menuitem", { name: "Teleservice 0/11" })` |
| Teleservice (BAT) 0/5 | menuitem |  |  | `page.getByRole("menuitem", { name: "Teleservice (BAT) 0/5" })` |
| Call Activity 0/3 | menuitem |  |  | `page.getByRole("menuitem", { name: "Call Activity 0/3" })` |
| Task 0/1 | menuitem |  |  | `page.getByRole("menuitem", { name: "Task 0/1" })` |
| Opt Out 0/6 | menuitem |  |  | `page.getByRole("menuitem", { name: "Opt Out 0/6" })` |
| Packages 0/7 | menuitem |  |  | `page.getByRole("menuitem", { name: "Packages 0/7" })` |
| Clear All | button |  |  | `page.getByRole("button", { name: "reload Clear All", exact: true })` |
| Apply To Preview | button | disabled primary |  | `page.getByRole("button", { name: "check Apply To Preview", exact: true })` |
| menu-fold | button |  |  | `page.getByRole("button", { name: "menu-fold" })` |
| Refresh | button |  |  | `page.getByRole("button", { name: "reload Refresh", exact: true })` |
| Export | button | disabled |  | `page.getByRole("button", { name: "download Export", exact: true })` |
| Customer | columnheader |  |  | `page.getByRole("columnheader", { name: "Customer" })` |
| Rego | columnheader |  |  | `page.getByRole("columnheader", { name: "Rego" })` |
| VIN | columnheader |  |  | `page.getByRole("columnheader", { name: "VIN" })` |
| DMS ID | columnheader |  |  | `page.getByRole("columnheader", { name: "DMS ID" })` |
| SMS | columnheader |  |  | `page.getByRole("columnheader", { name: "SMS" })` |
| Email | columnheader |  |  | `page.getByRole("columnheader", { name: "Email" })` |
Table columns: Customer | Rego | VIN | DMS ID | SMS | Email

## Tab: Queue Report
Open with: `page.getByRole("tab", { name: "Queue Report", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Customer 4/38 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(14) /* POSITIONAL: 32 matches */` |
| Vehicle 2/74 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(15) /* POSITIONAL: 32 matches */` |
| Repair order 0/27 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(16) /* POSITIONAL: 32 matches */` |
| Deal 0/23 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(17) /* POSITIONAL: 32 matches */` |
| Appointment 0/19 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(18) /* POSITIONAL: 32 matches */` |
| Latest Package 0/7 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(19) /* POSITIONAL: 32 matches */` |
| Notification 0/20 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(20) /* POSITIONAL: 32 matches */` |
| Activity 0/9 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(21) /* POSITIONAL: 32 matches */` |
| Activity count 0/5 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(22) /* POSITIONAL: 32 matches */` |
| Loyalty 0/8 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(23) /* POSITIONAL: 32 matches */` |
| Current Date 0/5 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(24) /* POSITIONAL: 32 matches */` |
| Survey 0/6 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(25) /* POSITIONAL: 32 matches */` |
| Teleservice 0/11 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(26) /* POSITIONAL: 32 matches */` |
| Teleservice (BAT) 0/5 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(27) /* POSITIONAL: 32 matches */` |
| Call Activity 0/3 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(28) /* POSITIONAL: 32 matches */` |
| Task 0/1 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(29) /* POSITIONAL: 32 matches */` |
| Opt Out 0/6 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(30) /* POSITIONAL: 32 matches */` |
| Packages 0/7 | menuitem |  |  | `page.locator("[role=\"menuitem\"],li").nth(31) /* POSITIONAL: 32 matches */` |
| Clear All | button |  |  | `page.locator("button:has(:text-is(\"Clear All\"))")` |
| Apply To Preview | button | disabled primary |  | `page.locator("button:has(:text-is(\"Apply To Preview\"))")` |
| menu-fold | button |  |  | `page.locator("[role=\"button\"],button").nth(7) /* POSITIONAL: 11 matches */` |
| Refresh | button |  |  | `page.locator("button:has(:text-is(\"Refresh\"))")` |
| Export | button | disabled |  | `page.locator("button:has(:text-is(\"Export\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Customer | columnheader |  |  | `page.locator("th:has(:text-is(\"Customer\"))")` |
| Rego | columnheader |  |  | `page.locator("th:has(:text-is(\"Rego\"))")` |
| VIN | columnheader |  |  | `page.locator("th:has(:text-is(\"VIN\"))")` |
| DMS ID | columnheader |  |  | `page.locator("th:has(:text-is(\"DMS ID\"))")` |
| SMS | columnheader |  |  | `page.locator("th:has(:text-is(\"SMS\"))")` |
| Email | columnheader |  |  | `page.locator("th:has(:text-is(\"Email\"))")` |
| Queue Report | button | primary |  | `page.getByRole("button", { name: "Queue Report", exact: true })` |
Table columns: Customer | Rego | VIN | DMS ID | SMS | Email
Table columns: Run | Status | Delivery

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/query-preset/dealer-template` → 200 ?group
- GET `/marketing/list-builders/%7Bn%7D/status` → 200
- GET `/marketing/list-builders/%7Bn%7D` → 200
- GET `/marketing/list-builders/%7Bn%7D/overview` → 200
- GET `/marketing/list-builders/%7Bn%7D/contact-of-list` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/common/list-builder-log/%7Bn%7D` → 200
- GET `/marketing/common/changes` → 200 ?docName&docKey
- GET `/marketing/audit-logs/automations-edit` → 200 ?page&pageSize&docKey
- GET `/core/query-preset/dealer-template/fields` → 200
- GET `/marketing/list-builders/%7Bn%7D/build-view/status` → 200
- GET `/marketing/list-builders/%7Bn%7D/build-view/data` → 200 ?page&pageSize
- GET `/core/common/timezones` → 200 ?fe
- GET `/marketing/list-builders/%7Bn%7D/queue-report-logs` → 200 ?page&pageSize
- GET `/marketing/list-builders/%7Bn%7D/queue-report-setting` → 200

## Warnings
- unverified_interactive:1
