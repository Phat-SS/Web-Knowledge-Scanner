# WeCRM
- URL: `/reports/global-reports/outstanding-cases`
- Scanned: 2026-12-10T09:57:21.423Z · status: **ok** · verified locators: 44/54
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/common/global-campaign-subcategories`, `/report/report-list`, `/core/common/organization`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Dealership Selection | multiselect |  |  options(9+): Adelaide MINI Garage, AdelaideBMW, Albany World of Cars, Astra Cilandak, Astra Cilandak (MINI ), Astra Denpasar, Astra Denpasar (MINI Service), Astra Makassar, Astra Makassar (MINI Service) | `page.locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Dealership Selection\"))")` |
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true })` |
| Campaigns | button |  |  | `page.getByRole("button", { name: "Campaigns", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Outbound Calls | tab |  |  | `page.getByRole("tab", { name: "Outbound Calls", exact: true })` |
| Inbound Report | tab |  |  | `page.getByRole("tab", { name: "Inbound Report", exact: true })` |
| New Calls | tab |  |  | `page.getByRole("tab", { name: "New Calls", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Service Due Reminder (SDR) | columnheader |  |  | `page.getByRole("columnheader", { name: "Service Due Reminder (SDR)" })` |
| Service Overdue Reminder (SOR) | columnheader |  |  | `page.getByRole("columnheader", { name: "Service Overdue Reminder (SOR)" })` |
| Lapsed Service Reminder (LSR) | columnheader |  |  | `page.getByRole("columnheader", { name: "Lapsed Service Reminder (LSR)" })` |
| Complimentary Inspection Reminder (CIR) | columnheader |  |  | `page.getByRole("columnheader", { name: "Complimentary Inspection Reminder (CIR)" })` |
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Dealership | columnheader |  |  | `page.getByRole("columnheader", { name: "Dealership" })` |
| Total | columnheader |  |  | `page.getByRole("columnheader", { name: "Total" })` |

## Tables
1. columns: Dealership | Service Due Reminder (SDR) | Service Overdue Reminder (SOR) | Lapsed Service Reminder (LSR) | Complimentary Inspection Reminder (CIR) | Total | Dealership | Total
   - rows seen: 12, sortable: Dealership, Service Due Reminder (SDR), Service Overdue Reminder (SOR), Lapsed Service Reminder (LSR), Complimentary Inspection Reminder (CIR), Total, Dealership, Total, selection: false, pagination: true (Viewing 1-4 of 4)
   - row actions: none

## Tab: Inbound Report
Open with: `page.getByRole("tab", { name: "Inbound Report", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Dealership Selection | multiselect |  |  | `page.locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Dealership Selection\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Show Priority | button |  |  | `page.getByRole("button", { name: "eye Show Priority", exact: true })` |
| Dealership | columnheader |  |  | `page.getByRole("columnheader", { name: "Dealership" })` |
| Email Replies | columnheader |  |  | `page.getByRole("columnheader", { name: "Email Replies" })` |
| Online Service Booking | columnheader |  |  | `page.getByRole("columnheader", { name: "Online Service Booking" })` |
| SMS Replies | columnheader |  |  | `page.getByRole("columnheader", { name: "SMS Replies" })` |
| Total | columnheader |  |  | `page.getByRole("columnheader", { name: "Total" })` |
| combobox:div@main#2 | select |  |  | `page.locator(".ant-select").nth(3) /* POSITIONAL: 4 matches */` |
Table columns: Dealership | Service Due Reminder (SDR) | Service Overdue Reminder (SOR) | Lapsed Service Reminder (LSR) | Complimentary Inspection Reminder (CIR) | Total | Dealership | Total
Table columns: Dealership | Email Replies | Online Service Booking | SMS Replies | Total

## Tab: New Calls
Open with: `page.getByRole("tab", { name: "New Calls", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Dealership Selection | multiselect |  |  | `page.locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Dealership Selection\"))").nth(1) /* POSITIONAL: 3 matches */` |
| Show Priority | button |  |  | `page.locator("button:has(:text-is(\"Show Priority\"))")` |
| Dealership | columnheader |  |  | `page.locator("th:has(:text-is(\"Dealership\"))").nth(2) /* POSITIONAL: 5 matches */` |
| Email Replies | columnheader |  |  | `page.locator("th:has(:text-is(\"Email Replies\"))")` |
| Online Service Booking | columnheader |  |  | `page.locator("th:has(:text-is(\"Online Service Booking\"))")` |
| SMS Replies | columnheader |  |  | `page.locator("th:has(:text-is(\"SMS Replies\"))")` |
| Total | columnheader |  |  | `page.locator("th:has(:text-is(\"Total\"))").nth(2) /* POSITIONAL: 5 matches */` |
| combobox:div@main#2 | select |  |  | `page.locator(".ant-select").nth(3) /* POSITIONAL: 6 matches */` |
| Dealership Selection | multiselect |  |  | `page.locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Dealership Selection\"))").nth(2) /* POSITIONAL: 3 matches */` |
| Initiated | checkbox |  |  | `page.getByLabel("Initiated", { exact: true })` |
| Rescheduled | checkbox |  |  | `page.getByLabel("Rescheduled", { exact: true })` |
| All | checkbox |  |  | `page.getByLabel("All", { exact: true })` |
| Campaigns | button |  |  | `page.getByRole("button", { name: "Campaigns", exact: true })` |
Table columns: Dealership | Service Due Reminder (SDR) | Service Overdue Reminder (SOR) | Lapsed Service Reminder (LSR) | Complimentary Inspection Reminder (CIR) | Total | Dealership | Total
Table columns: Dealership | Email Replies | Online Service Booking | SMS Replies | Total
Table columns: 

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/global-campaign-subcategories` → 200
- GET `/report/report-list` → 200
- GET `/core/common/organization` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
- GET `/task-management/common/task-types` → 200

## Warnings
- unverified_interactive:3
