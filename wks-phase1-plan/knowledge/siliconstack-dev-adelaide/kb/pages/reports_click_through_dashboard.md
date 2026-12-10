# WeCRM
- URL: `/reports/click-through-dashboard`
- Scanned: 2026-12-10T09:53:18.061Z · status: **ok** · verified locators: 26/28
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/organisations/informations`, `/report/report-list`, `/marketing/common/click-through-category-types`, `/core/common/organization`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| category type select input | select |  |  options(9+): All, Campaign, Appointment confirmation, Appointment Receipt, Batteries Due, BMW 3 Year Birthday, BMW/MINI 3 Year Birthday, BMW/MINI 3G Service Reminder Journey, BMW/MINI 3G Service Reminder (5 - 10 Years) | `page.locator(".ant-select.category-type-select-input")` |
| Search for Link (URL) | text |  |  | `page.getByPlaceholder("Search for Link (URL)", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| arrows-alt | button |  |  | `page.getByRole("button", { name: "arrows-alt" })` |
| Search | button | primary |  | `page.getByRole("button", { name: "Search", exact: true })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true }).nth(1) /* POSITIONAL: 2 matches */` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| First Clicked | columnheader |  |  | `page.getByRole("columnheader", { name: "First Clicked" })` |
| Last Clicked | columnheader |  |  | `page.getByRole("columnheader", { name: "Last Clicked" })` |
| Unique | columnheader |  |  | `page.getByRole("columnheader", { name: "Unique" })` |
| Total | columnheader |  |  | `page.getByRole("columnheader", { name: "Total" })` |

## Tables
1. columns: Link (URL) | First Clicked | Last Clicked | Unique | Total
   - rows seen: 0, sortable: First Clicked, Last Clicked, Unique, Total, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/organisations/informations` → 200
- GET `/report/report-list` → 200
- GET `/marketing/common/click-through-category-types` → 200
- GET `/core/common/organization` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}

## Warnings
- unverified_interactive:2
