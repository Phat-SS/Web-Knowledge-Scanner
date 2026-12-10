# WeCRM
- URL: `/reports/global-reports/contact-centre-results`
- Scanned: 2026-12-10T09:54:42.349Z · status: **partial** · verified locators: 32/32
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/user-profile`, `/core/version/latest`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/report/report-list`, `/marketing/common/global-campaign-subcategories`, `/marketing/crc/manage-reps/dealer-agents`, `/notification-hub/notifications/ws-ticket`, `/core/common/organization`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Agent | columnheader |  |  | `page.getByRole("columnheader", { name: "Agent" })` |
| SDR Bookings | columnheader |  |  | `page.locator("th:has(:text-is(\"SDR Bookings\"))")` |
| SDR Bookings Conversion | columnheader |  |  | `page.getByRole("columnheader", { name: "SDR Bookings Conversion" })` |
| SOR Bookings | columnheader |  |  | `page.locator("th:has(:text-is(\"SOR Bookings\"))")` |
| SOR Bookings Conversion | columnheader |  |  | `page.getByRole("columnheader", { name: "SOR Bookings Conversion" })` |
| CIR Bookings | columnheader |  |  | `page.locator("th:has(:text-is(\"CIR Bookings\"))")` |
| CIR Bookings Conversion | columnheader |  |  | `page.getByRole("columnheader", { name: "CIR Bookings Conversion" })` |
| Dials | columnheader |  |  | `page.getByRole("columnheader", { name: "Dials" })` |
| Contacted | columnheader |  |  | `page.locator("th:has(:text-is(\"Contacted\"))")` |
| Contacted Conversion | columnheader |  |  | `page.getByRole("columnheader", { name: "Contacted Conversion" })` |
| Bookings | columnheader |  |  | `page.locator("th:has(:text-is(\"Bookings\"))")` |
| Target | columnheader |  |  | `page.getByRole("columnheader", { name: "Target" })` |
| Diff | columnheader |  |  | `page.getByRole("columnheader", { name: "Diff" })` |
| Lost | columnheader |  |  | `page.getByRole("columnheader", { name: "Lost" })` |

## Tables
1. columns: Agent | SDR Bookings | SDR Bookings Conversion | SOR Bookings | SOR Bookings Conversion | CIR Bookings | CIR Bookings Conversion | Dials | Contacted | Contacted Conversion | Bookings | Target | Diff | Lost
   - rows seen: 0, sortable: Agent, SDR Bookings, SDR Bookings Conversion, SOR Bookings, SOR Bookings Conversion, CIR Bookings, CIR Bookings Conversion, Dials, Contacted, Contacted Conversion, Bookings, Target, Diff, Lost, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- GET `/core/version/latest` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/report/report-list` → 200
- GET `/marketing/common/global-campaign-subcategories` → 200
- GET `/marketing/crc/manage-reps/dealer-agents` → 200 ?fe
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
- GET `/core/common/organization` → 200

## Warnings
- opener_no_overlay:button:filters@main
