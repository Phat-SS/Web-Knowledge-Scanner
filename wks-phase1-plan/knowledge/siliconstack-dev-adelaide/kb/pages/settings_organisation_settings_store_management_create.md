# WeCRM
- URL: `/settings/organisation-settings/store-management/create`
- Scanned: 2026-12-10T10:39:15.557Z · status: **ok** · verified locators: 22/26
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/core/common/countries`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/common/state`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Phone Number | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Phone Number\"]) input:not([type=hidden])")` |
| Email | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Email\"]) input:not([type=hidden])")` |
| Address | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Address\"]) input:not([type=hidden])")` |
| combobox:div@card | select | disabled |  | `page.locator(".ant-select").nth(0) /* POSITIONAL: 4 matches */` |
| combobox:div@card#2 | select |  |  options(8+): Australian Capital Territory, New South Wales, Northern Territory, Queensland, South Australia, Tasmania, Victoria, Western Australia | `page.locator(".ant-select").nth(1) /* POSITIONAL: 4 matches */` |
| combobox:div@card#3 | select |  |  options(0):  | `page.locator(".ant-select").nth(2) /* POSITIONAL: 4 matches */` |
| combobox:div@card#4 | select |  |  options(0):  | `page.locator(".ant-select").nth(3) /* POSITIONAL: 4 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | disabled primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/common/countries` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/common/state` → 200 ?fe
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:4
