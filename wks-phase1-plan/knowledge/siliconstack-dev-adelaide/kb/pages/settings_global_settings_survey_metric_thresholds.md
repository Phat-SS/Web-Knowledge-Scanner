# WeCRM
- URL: `/settings/global-settings/survey-metric-thresholds`
- Scanned: 2026-12-10T10:06:59.466Z · status: **ok** · verified locators: 17/17
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/surveys/metric-thresholds`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Save Changes | button | disabled primary |  | `page.getByRole("button", { name: "Save Changes", exact: true })` |

## Tables
1. columns: Metric | Unit | Target | Warning
   - rows seen: 6, sortable: none, selection: false, pagination: false
   - row actions: up, down, up, down

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/surveys/metric-thresholds` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
