# WeCRM
- URL: `/reports/global-reports/agent-leaderboard-report`
- Scanned: 2026-12-10T09:54:16.170Z · status: **ok** · verified locators: 27/27
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/crc/manage-reps/dealer-agents`, `/marketing/common/global-campaign-subcategories`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`, `/core/common/organization`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| dealer select input | multiselect |  |  options(9+): All, Adelaide MINI Garage, AdelaideBMW, Albany World of Cars, Astra Cilandak, Astra Cilandak (MINI ), Astra Denpasar, Astra Denpasar (MINI Service), Astra Makassar | `page.locator(".ant-select.dealer-select-input")` |
| agent select input | multiselect |  |  options(8+): All, Ai Vo 1, Alex Nguyen 3, An Mao, Avery SM1, Call Center Rep, Chou Ha Ha 📲, Cuong ALR | `page.locator(".ant-select.agent-select-input")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Campaigns | button |  |  | `page.getByRole("button", { name: "Campaigns", exact: true })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Complimentary Inspection Reminder (CIR) | columnheader |  |  | `page.getByRole("columnheader", { name: "Complimentary Inspection Reminder (CIR)" })` |
| Service Due Reminder (SDR) | columnheader |  |  | `page.getByRole("columnheader", { name: "Service Due Reminder (SDR)" })` |
| Service Overdue Reminder (SOR) | columnheader |  |  | `page.getByRole("columnheader", { name: "Service Overdue Reminder (SOR)" })` |
| Dials Day | columnheader |  |  | `page.getByRole("columnheader", { name: "Dials Day" })` |
| Contacted Day | columnheader |  |  | `page.getByRole("columnheader", { name: "Contacted Day" })` |
| Bookings Day | columnheader |  |  | `page.getByRole("columnheader", { name: "Bookings Day" })` |
| Bookings Week | columnheader |  |  | `page.getByRole("columnheader", { name: "Bookings Week" })` |

## Tables
1. columns: Agent | Days % | Total | Complimentary Inspection Reminder (CIR) | Service Due Reminder (SDR) | Service Overdue Reminder (SOR) | Dials Day | Contacted Day | Bookings Day | Bookings Week
   - rows seen: 0, sortable: Complimentary Inspection Reminder (CIR), Service Due Reminder (SDR), Service Overdue Reminder (SOR), Dials Day, Contacted Day, Bookings Day, Bookings Week, selection: false, pagination: false
   - row actions: none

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
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/crc/manage-reps/dealer-agents` → 200 ?fe
- GET `/marketing/common/global-campaign-subcategories` → 200
- GET `/report/report-list` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
- GET `/core/common/organization` → 200
