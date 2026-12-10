# WeCRM
- URL: `/call-centre/manage-reps?tab=settings`
- Scanned: 2026-12-10T09:45:33.435Z · status: **ok** · verified locators: 23/23
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/marketing/crc/common/notification-asignments`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/crc/manage-reps/settings/assignees`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Schedules | tab |  |  | `page.getByRole("tab", { name: "Schedules", exact: true })` |
| Settings | tab |  |  | `page.getByRole("tab", { name: "Settings", exact: true })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Call Centre | link |  |  | `page.getByRole("link", { name: "Call Centre", exact: true })` |
| arrow-left | link |  |  | `page.getByRole("link", { name: "arrow-left" })` |

## Tab: Schedules
Open with: `page.getByRole("tab", { name: "Schedules", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search Rep | text | max=150 |  | `page.getByPlaceholder("Search Rep", { exact: true })` |
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
Table columns: Name | Monday | Tuesday | Wednesday | Thursday | Friday | Saturday | Sunday

## API calls observed
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&tag_exp&dl&dr&sid&sct&seg&dt&_s&tfd&en&epn.percent_scrolled&_ee&_et
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/crc/common/notification-asignments` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/crc/manage-reps/settings/assignees` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/crc/manage-reps` → 200
