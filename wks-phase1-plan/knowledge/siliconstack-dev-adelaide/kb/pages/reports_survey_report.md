# WeCRM
- URL: `/reports/survey-report`
- Scanned: 2026-12-10T10:23:20.997Z · status: **ok** · verified locators: 18/18
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/dealer/appearance-setting`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/identity/user-profile`, `/notification-hub/notifications/unread-count`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Sales Survey | tab |  |  | `page.getByRole("tab", { name: "Sales Survey", exact: true })` |
| Service Survey | tab |  |  | `page.getByRole("tab", { name: "Service Survey", exact: true })` |

## Tab: Service Survey
Open with: `page.getByRole("tab", { name: "Service Survey", exact: true })`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/identity/user-profile` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/report/report-list` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{reportId,parameters}
- GET `/notification-hub/notifications/ws-ticket` → 200
