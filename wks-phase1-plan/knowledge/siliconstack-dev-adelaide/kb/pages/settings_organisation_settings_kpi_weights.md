# Weight sets
- URL: `/settings/organisation-settings/kpi-weights`
- Scanned: 2026-12-10T10:10:59.008Z · status: **ok** · verified locators: 17/17
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/dealer/appearance-setting`, `/identity/self/operations`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/core/version/latest`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/lms/kpi-weight-sets`, `/notification-hub/notifications/ws-ticket`
- Headings: Weight sets

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| New Weight Set | button | primary |  | `page.getByRole("button", { name: "New Weight Set" })` |

## Tables
1. (card "Weight sets") columns: Weight set | Unit | Effective from | Effective to | Usage | Action
   - rows seen: 0 (empty state), sortable: none, selection: false, pagination: false
   - row actions: none

## Transitions
- New Weight Set → `/settings/organisation-settings/kpi-weights/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/lms/kpi-weight-sets` → 200 ?page&pageSize&sort
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/lms/kpi-metrics` → 200
- POST `/identity/activity` → 200
