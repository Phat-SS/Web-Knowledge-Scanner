# WeCRM
- URL: `/settings/organisation-settings/user-group-management/manage-groups`
- Scanned: 2026-12-10T10:39:51.995Z · status: **ok** · verified locators: 22/22
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/identity/groups`, `/identity/organization-users`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add New Group | button |  |  | `page.getByRole("button", { name: "plus Add New Group", exact: true })` |

## Dialog: Add New Group
Open with: `page.getByRole("button", { name: "plus Add New Group", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add New Group\"))").locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Description | textarea |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add New Group\"))").locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/identity/groups` → 200
- GET `/identity/organization-users` → 200 ?isPaging&includeGlobal&fe
- GET `/notification-hub/notifications/ws-ticket` → 200
