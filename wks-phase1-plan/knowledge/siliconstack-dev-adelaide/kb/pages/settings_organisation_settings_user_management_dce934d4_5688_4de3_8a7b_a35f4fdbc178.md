# WeCRM
- URL: `/settings/organisation-settings/user-management/dce934d4-5688-4de3-8a7b-a35f4fdbc178`
- Scanned: 2026-12-10T10:40:08.096Z · status: **ok** · verified locators: 30/36
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/user-profile`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/common/job-titles`, `/identity/users/%7Bid%7D`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch").nth(0) /* POSITIONAL: 2 matches */` |
| generic:div@card | upload |  |  | `page.locator(".ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| button:span@card | upload |  |  | `page.locator(".ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| First Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"First Name\"]) input:not([type=hidden])")` |
| Last Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Last Name\"]) input:not([type=hidden])")` |
| Phone | text | max=16 |  | `page.locator(".ant-form-item:has(label[title=\"Phone\"]) input:not([type=hidden])")` |
| Email | text | required disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Email\"]) input:not([type=hidden])")` |
| combobox:div@card | select |  |  options(10+): Administration, Administration Co-Ordinator, Aftermarket Consultant, Aftermarket Manager, Aftersales Manager, Assistant General Manager, Assistant Manager, Assistant Service Manager, Brand Manager, Business Account Manager | `page.locator(".ant-select")` |
| Employee Code | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Employee Code\"]) input:not([type=hidden])")` |
| switch:button@card | switch |  |  | `page.locator(".ant-switch").nth(1) /* POSITIONAL: 2 matches */` |
| Strict Permanent | radio |  |  | `page.getByLabel("Strict Permanent", { exact: true })` |
| Strict Expiring | radio |  |  | `page.getByLabel("Strict Expiring", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Send Via Email | button | primary |  | `page.locator("[role=\"button\"],button").nth(6) /* POSITIONAL: 10 matches */` |
| Link With SSO | button | primary |  | `page.locator("[role=\"button\"],button").nth(7) /* POSITIONAL: 10 matches */` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| User Information | tab |  |  | `page.getByRole("tab", { name: "User Information", exact: true })` |
| Role & Permission | tab |  |  | `page.getByRole("tab", { name: "Role & Permission", exact: true })` |

## Tab: Role & Permission
Open with: `page.getByRole("tab", { name: "Role & Permission", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Assign Role | button | primary |  | `page.getByRole("button", { name: "Assign Role", exact: true })` |
| Role Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Role Name" })` |
Table columns: Role Name

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/common/job-titles` → 200
- GET `/identity/users/%7Bid%7D` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/identity/users/%7Bid%7D/roles` → 200 ?role&entityContext&roleEntityId

## Warnings
- unverified_interactive:6
