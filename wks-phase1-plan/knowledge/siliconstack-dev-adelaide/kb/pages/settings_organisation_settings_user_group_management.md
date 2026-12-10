# WeCRM
- URL: `/settings/organisation-settings/user-group-management`
- Scanned: 2026-12-10T10:15:01.343Z · status: **ok** · verified locators: 17/17
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/identity/groups`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Manage Groups | button | primary |  | `page.getByRole("button", { name: "Manage Groups", exact: true })` |

## Tables
1. columns: Group/User Name | Role | Action
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none

## Transitions
- Manage Groups → `/settings/organisation-settings/user-group-management/manage-groups`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&_ee&tfd&ae&epn.percent_scrolled&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/groups` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/identity/organization-users` → 200 ?isPaging&includeGlobal&fe
