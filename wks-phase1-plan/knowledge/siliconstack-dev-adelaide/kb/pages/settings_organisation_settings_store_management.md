# WeCRM
- URL: `/settings/organisation-settings/store-management`
- Scanned: 2026-12-10T10:14:16.803Z · status: **ok** · verified locators: 21/21
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/dealer/stores`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Store | button | primary |  | `page.getByRole("button", { name: "Add Store", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Address | columnheader |  |  | `page.getByRole("columnheader", { name: "Address" })` |
| Email | columnheader |  |  | `page.getByRole("columnheader", { name: "Email" })` |

## Tables
1. columns: Name | Address | Phone Number | Email
   - rows seen: 0, sortable: Name, Address, Email, selection: false, pagination: false
   - row actions: none

## Transitions
- Add Store → `/settings/organisation-settings/store-management/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&_ee&tfd&ae&epn.percent_scrolled&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/dealer/stores` → 200 ?page&pageSize&sort
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/countries` → 200
- GET `/core/common/state` → 200 ?fe
