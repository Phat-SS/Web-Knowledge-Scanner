# WeCRM
- URL: `/reports/organisation-reports`
- Scanned: 2026-12-10T09:58:46.218Z · status: **ok** · verified locators: 54/54
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/self/operations`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`, `/report/report-list`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Campaign ROI | link |  |  | `page.getByRole("link", { name: "Campaign ROI", exact: true })` |
| Campaign Count | link |  |  | `page.getByRole("link", { name: "Campaign Count", exact: true })` |
| Historical Data | link |  |  | `page.getByRole("link", { name: "Historical Data", exact: true })` |
| Vehicle Normalisation | link |  |  | `page.getByRole("link", { name: "car Vehicle Normalisation", exact: true })` |
| Unassigned Vehicle | link |  |  | `page.getByRole("link", { name: "car Unassigned Vehicle", exact: true })` |
| Appointments | link |  |  | `page.getByRole("link", { name: "clock-circle Appointments", exact: true })` |
| Repair Order Counts | link |  |  | `page.getByRole("link", { name: "tool Repair Order Counts", exact: true })` |
| Deal Counts | link |  |  | `page.getByRole("link", { name: "tags Deal Counts", exact: true })` |
| Historical Integration Files | link |  |  | `page.getByRole("link", { name: "Historical Integration Files", exact: true })` |
| Full ROI | link |  |  | `page.getByRole("link", { name: "Full ROI", exact: true })` |
| Agent Leaderboard Report | link |  |  | `page.getByRole("link", { name: "file-text Agent Leaderboard Report", exact: true })` |
| Organisation Usage | link |  |  | `page.getByRole("link", { name: "Organisation Usage", exact: true })` |
| SMS | link |  |  | `page.getByRole("link", { name: "mail SMS", exact: true })` |
| Teleservice Report Notification Journey Progress Notification Effectiveness | link |  |  | `page.getByRole("link", { name: "Teleservice Report Notification Journey Progress Notification Effectiveness", exact: true })` |
| Click Through Report Campaign Performance Campaign Trend Over Time | link |  |  | `page.getByRole("link", { name: "Click Through Report Campaign Performance Campaign Trend Over Time", exact: true })` |
| Dials Per Hour Report | link |  |  | `page.getByRole("link", { name: "file-text Dials Per Hour Report", exact: true })` |
| Survey Report | link |  |  | `page.getByRole("link", { name: "file-text Survey Report", exact: true })` |
| Email Collection | link |  |  | `page.getByRole("link", { name: "Email Collection", exact: true })` |
| No Contact | link |  |  | `page.getByRole("link", { name: "No Contact", exact: true })` |
| Opt Out | link |  |  | `page.getByRole("link", { name: "Opt Out", exact: true })` |
| Customer Recovery | link |  |  | `page.getByRole("link", { name: "Customer Recovery", exact: true })` |
| Declined Repairs | link |  |  | `page.getByRole("link", { name: "tool Declined Repairs", exact: true })` |
| Open and Click | link |  |  | `page.getByRole("link", { name: "Open and Click", exact: true })` |
| Survey | link |  |  | `page.getByRole("link", { name: "Survey", exact: true })` |
| All Loyalty Member | link |  |  | `page.getByRole("link", { name: "All Loyalty Member", exact: true })` |
| Vehicle Ownership Management | link |  |  | `page.getByRole("link", { name: "Vehicle Ownership Management", exact: true })` |
| Duplicate Lead Report | link |  |  | `page.getByRole("link", { name: "team Duplicate Lead Report", exact: true })` |
| LMS Report | link |  |  | `page.getByRole("link", { name: "pie-chart LMS Report", exact: true })` |
| KPI leaderboard | link |  |  | `page.getByRole("link", { name: "trophy KPI leaderboard", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/report/report-list` → 200
