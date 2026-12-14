# WeCRM
- URL: `/reports/declined-repair`
- Scanned: 2026-12-10T09:53:39.773Z · status: **ok** · verified locators: 29/29
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/identity/user-profile`, `/core/organisations/informations`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| combobox:div@main | select |  |  options(7): One Week, Two Weeks, One Month, Two Months, Three Months, Six Months, Twelve Months | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Download | button | disabled primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |
| Clear Filter | button | disabled |  | `page.getByRole("button", { name: "Clear Filter", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Advisor | columnheader |  |  | `page.getByRole("columnheader", { name: "Advisor" })` |
| Total ROs | columnheader |  |  | `page.getByRole("columnheader", { name: "Total ROs" })` |
| ROs with Declined Repairs | columnheader |  |  | `page.locator("th:has(:text-is(\"ROs with Declined Repairs\"))")` |
| % ROs with Declined Repairs | columnheader |  |  | `page.getByRole("columnheader", { name: "% ROs with Declined Repairs" })` |
| Repair Orders Generated | columnheader |  |  | `page.getByRole("columnheader", { name: "Repair Orders Generated" })` |
| Invoice Total ROI | columnheader |  |  | `page.getByRole("columnheader", { name: "Invoice Total ROI" })` |
| Warranty ROI | columnheader |  |  | `page.getByRole("columnheader", { name: "Warranty ROI" })` |
| Return Rate | columnheader |  |  | `page.getByRole("columnheader", { name: "Return Rate" })` |

## Tables
1. columns: Notifications | Return On Investment | Call Centre | Emails | SMS | Mail | ROs | Service Revenue
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none
2. columns: Advisor | Total ROs | ROs with Declined Repairs | % ROs with Declined Repairs | Repair Orders Generated | Invoice Total ROI | Warranty ROI | Return Rate
   - rows seen: 0, sortable: Advisor, Total ROs, ROs with Declined Repairs, % ROs with Declined Repairs, Repair Orders Generated, Invoice Total ROI, Warranty ROI, Return Rate, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&_et&tfd&_ee
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/user-profile` → 200
- GET `/core/organisations/informations` → 200
- GET `/report/report-list` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
