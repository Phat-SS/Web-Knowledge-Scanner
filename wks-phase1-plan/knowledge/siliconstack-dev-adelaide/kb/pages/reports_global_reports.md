# WeCRM
- URL: `/reports/global-reports`
- Scanned: 2026-12-10T09:54:05.139Z · status: **ok** · verified locators: 31/31
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Full ROI | link |  |  | `page.getByRole("link", { name: "Full ROI", exact: true })` |
| Email/SMS Tracking Report | link |  |  | `page.getByRole("link", { name: "Email/SMS Tracking Report", exact: true })` |
| Teleservice Report Notification Journey Progress Notification Effectiveness | link |  |  | `page.getByRole("link", { name: "Teleservice Report Notification Journey Progress Notification Effectiveness", exact: true })` |
| Click Through Report Campaign Performance Campaign Trend Over Time | link |  |  | `page.getByRole("link", { name: "Click Through Report Campaign Performance Campaign Trend Over Time", exact: true })` |
| Outstanding Cases (LIVE) | link |  |  | `page.getByRole("link", { name: "file-text Outstanding Cases (LIVE)", exact: true })` |
| Contact Centre Results Report | link |  |  | `page.getByRole("link", { name: "file-text Contact Centre Results Report", exact: true })` |
| Dials Per Hour Report | link |  |  | `page.getByRole("link", { name: "file-text Dials Per Hour Report", exact: true })` |
| Agent Leaderboard Report | link |  |  | `page.getByRole("link", { name: "file-text Agent Leaderboard Report", exact: true })` |
| Task Management Report | link |  |  | `page.getByRole("link", { name: "reconciliation Task Management Report", exact: true })` |
| Survey Report | link |  |  | `page.getByRole("link", { name: "file-text Survey Report", exact: true })` |
| Global Campaign Count | link |  |  | `page.getByRole("link", { name: "bar-chart Global Campaign Count", exact: true })` |
| LMS Global Report | link |  |  | `page.getByRole("link", { name: "pie-chart LMS Global Report", exact: true })` |

## API calls observed
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/report/report-list` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
