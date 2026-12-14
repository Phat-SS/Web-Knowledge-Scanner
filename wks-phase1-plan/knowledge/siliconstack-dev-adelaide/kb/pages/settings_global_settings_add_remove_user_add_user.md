# WeCRM
- URL: `/settings/global-settings/add-remove-user/add-user`
- Scanned: 2026-12-10T10:25:58.247Z · status: **ok** · verified locators: 27/31
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/version/latest`, `/core/common/job-titles`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| generic:div@card | upload |  |  | `page.locator(".ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| button:span@card | upload |  |  | `page.locator(".ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| First Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"First Name\"]) input:not([type=hidden])")` |
| Last Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Last Name\"]) input:not([type=hidden])")` |
| Phone | text | max=16 |  | `page.locator(".ant-form-item:has(label[title=\"Phone\"]) input:not([type=hidden])")` |
| Email | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Email\"]) input:not([type=hidden])")` |
| combobox:div@card | select |  |  options(10+): Administration, Administration Co-Ordinator, Aftermarket Consultant, Aftermarket Manager, Aftersales Manager, Assistant General Manager, Assistant Manager, Assistant Service Manager, Brand Manager, Business Account Manager | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@card#2 | select | required |  options(2): Organisation, Global | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| Employee Code | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Employee Code\"]) input:not([type=hidden])")` |
| switch:button@card | switch |  |  | `page.locator(".ant-switch")` |
| Strict Permanent | radio |  |  | `page.getByLabel("Strict Permanent", { exact: true })` |
| Strict Expiring | radio |  |  | `page.getByLabel("Strict Expiring", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| User Information | tab |  |  | `page.getByRole("tab", { name: "User Information", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/version/latest` → 200
- GET `/core/common/job-titles` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:4
