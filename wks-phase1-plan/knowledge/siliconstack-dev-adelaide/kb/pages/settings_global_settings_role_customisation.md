# WeCRM
- URL: `/settings/global-settings/role-customisation`
- Scanned: 2026-12-10T10:06:41.481Z · status: **ok** · verified locators: 24/24
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/identity/roles`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Role | button | primary |  | `page.getByRole("button", { name: "Add Role", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Role Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Role Name" })` |
| Access Level | columnheader |  |  | `page.getByRole("columnheader", { name: "Access Level" })` |

## Tables
1. columns: Role Name | Access Level
   - rows seen: 103, sortable: Role Name, Access Level, selection: false, pagination: false
   - row actions: none

## Dialog: Add Role
Open with: `page.getByRole("button", { name: "Add Role", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Role Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Role\"))").locator(".ant-form-item:has(label[title=\"Role Name\"]) input:not([type=hidden])")` |
| combobox:div@dialog:Add_Role | select | required |  options(2): Organisation, Global | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Role\"))").locator(".ant-select")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/roles` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
