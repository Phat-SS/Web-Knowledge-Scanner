# WeCRM
- URL: `/reports/global-reports/click-through-dashboard`
- Scanned: 2026-12-10T09:54:27.002Z · status: **ok** · verified locators: 22/22
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/report/report-list`, `/core/organisations/informations`, `/marketing/common/click-through-category-types`, `/notification-hub/notifications/ws-ticket`, `/core/common/organization`, `/identity/users/%7Bid%7D/dealerships-v2`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| dealer select input | multiselect |  |  options(9+): All, Adelaide MINI Garage, AdelaideBMW, Albany World of Cars, Astra Cilandak, Astra Cilandak (MINI ), Astra Denpasar, Astra Denpasar (MINI Service), Astra Makassar | `page.locator(".ant-select.dealer-select-input")` |
| category type select input | select |  |  options(9+): All, Campaign, Appointment confirmation, Appointment Receipt, Batteries Due, BMW 3 Year Birthday, BMW/MINI 3 Year Birthday, BMW/MINI 3G Service Reminder Journey, BMW/MINI 3G Service Reminder (5 - 10 Years) | `page.locator(".ant-select.category-type-select-input")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true })` |
| arrows-alt | button |  |  | `page.getByRole("button", { name: "arrows-alt" })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/report/report-list` → 200
- GET `/core/organisations/informations` → 200
- GET `/marketing/common/click-through-category-types` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/organization` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
