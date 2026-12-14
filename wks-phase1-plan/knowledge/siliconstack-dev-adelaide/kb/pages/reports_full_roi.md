# WeCRM
- URL: `/reports/full-roi`
- Scanned: 2026-12-10T09:53:57.986Z · status: **ok** · verified locators: 21/21
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/report/report-list`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`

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

## Tables
1. columns: Notifications | Return On Investment | Call Centre | Emails | SMS | Mail | ROs | Service Revenue | Sales | Sales Revenue
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/report/report-list` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
