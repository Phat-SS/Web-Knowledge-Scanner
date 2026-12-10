# WeCRM
- URL: `/reports/global-reports/full-roi`
- Scanned: 2026-12-10T09:55:26.151Z · status: **ok** · verified locators: 20/23
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/common/click-through-category-types`, `/report/report-list`, `/core/common/organization`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| combobox:div@main | select |  |  options(7): One Week, Two Weeks, One Month, Two Months, Three Months, Six Months, Twelve Months | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| combobox:div@main#2 | multiselect |  |  options(9+): All Organisations, Adelaide MINI Garage, AdelaideBMW, Albany World of Cars, Astra Cilandak, Astra Cilandak (MINI ), Astra Denpasar, Astra Denpasar (MINI Service), Astra Makassar | `page.locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| combobox:div@main#3 | select |  |  options(9+): All, Campaign, Appointment confirmation, Appointment Receipt, Batteries Due, BMW 3 Year Birthday, BMW/MINI 3 Year Birthday, BMW/MINI 3G Service Reminder Journey, BMW/MINI 3G Service Reminder (5 - 10 Years) | `page.locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Download | button | primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |
| Clear Filter | button | disabled |  | `page.getByRole("button", { name: "Clear Filter", exact: true })` |

## Tables
1. columns: Notifications | Return On Investment | Call Centre | Emails | SMS | Mail | ROs | Service Revenue | Sales | Sales Revenue
   - rows seen: 57, sortable: none, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/click-through-category-types` → 200
- GET `/report/report-list` → 200
- GET `/core/common/organization` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}

## Warnings
- unverified_interactive:3
