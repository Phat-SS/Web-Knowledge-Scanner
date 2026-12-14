# WeCRM
- URL: `/reports/global-reports/teleservice-report`
- Scanned: 2026-12-10T09:57:46.827Z · status: **ok** · verified locators: 21/21
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/teleservice/filters/notification-report-types`, `/report/report-list`, `/core/organisations/informations`, `/core/common/organization`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| CBS | radio |  |  | `page.getByLabel("CBS", { exact: true })` |
| BAT | radio |  |  | `page.getByLabel("BAT", { exact: true })` |
| CCM | radio |  |  | `page.getByLabel("CCM", { exact: true })` |
| TYRE | radio |  |  | `page.getByLabel("TYRE", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/teleservice/filters/notification-report-types` → 200 ?teleserviceType
- GET `/report/report-list` → 200
- GET `/core/organisations/informations` → 200
- POST `/report/report-list/execution` → 200 ?name body{parameters,reportId}
- GET `/core/common/organization` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
