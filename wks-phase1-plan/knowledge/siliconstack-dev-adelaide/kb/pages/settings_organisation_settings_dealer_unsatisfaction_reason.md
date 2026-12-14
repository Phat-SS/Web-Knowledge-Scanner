# WeCRM
- URL: `/settings/organisation-settings/dealer-unsatisfaction-reason`
- Scanned: 2026-12-10T10:09:43.566Z · status: **ok** · verified locators: 20/20
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/user-profile`, `/identity/self/operations`, `/core/version/latest`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/task-management/task-reason`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Reason | button | primary |  | `page.getByRole("button", { name: "Add Reason", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Reason | columnheader |  |  | `page.getByRole("columnheader", { name: "Reason" })` |
| Priority | columnheader |  |  | `page.getByRole("columnheader", { name: "Priority" })` |

## Tables
1. columns: Reason | Priority | Action
   - rows seen: 0, sortable: Reason, Priority, selection: false, pagination: false
   - row actions: none

## Transitions
- Add Reason → `/settings/organisation-settings/dealer-unsatisfaction-reason/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/core/version/latest` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/task-management/task-reason` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
