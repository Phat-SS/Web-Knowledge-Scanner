# WeCRM
- URL: `/settings/global-settings/coupon/78`
- Scanned: 2026-12-10T10:27:41.582Z · status: **ok** · verified locators: 28/32
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/coupons/%7Bn%7D`, `/marketing/common/coupon-types`, `/notification-hub/notifications/ws-ticket`, `/core/common/grouping`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch")` |
| Coupon Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Coupon Name\"]) input:not([type=hidden])")` |
| Subtitle | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Subtitle\"]) input:not([type=hidden])")` |
| Body | textarea | required max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Body\"]) textarea")` |
| Disclaimer | textarea | max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Disclaimer\"]) textarea")` |
| combobox:div@card | multiselect |  |  options(10+): 5, A branch new group, abc, adasdas, Adelaide, Adelaide MINI Garage, AdelaideBMW, AL Maddington, AL Melville, AL Midland | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| Coupon Code | text | max=50 |  | `page.locator(".ant-form-item:has(label[title=\"Coupon Code\"]) input:not([type=hidden])")` |
| combobox:div@card#2 | select | required |  options(4): Amount Off, Percent Off, Set A Final Amount, Complimentary | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| Amount | text | required max=50 |  | `page.locator(".ant-form-item:has(label[title=\"Amount\"]) input:not([type=hidden])")` |
| Coupon Expires | checkbox |  |  | `page.getByLabel("Coupon Expires", { exact: true })` |
| Expires | radio |  |  | `page.getByLabel("Expires", { exact: true })` |
| textbox:input@card | text | max=150 |  | `page.locator("input:not([type=hidden])").nth(9) /* POSITIONAL: 13 matches */` |
| Expiry Date | radio |  |  | `page.getByLabel("Expiry Date", { exact: true })` |
| textbox:input@card#2 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(12) /* POSITIONAL: 13 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/coupons/%7Bn%7D` → 200
- GET `/marketing/common/coupon-types` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/grouping` → 200 ?fe

## Warnings
- unverified_interactive:4
