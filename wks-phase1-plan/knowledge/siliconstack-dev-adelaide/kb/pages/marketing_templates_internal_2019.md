# WeCRM
- URL: `/marketing/templates/internal/2019`
- Scanned: 2026-12-10T10:34:37.202Z · status: **ok** · verified locators: 22/27
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/notification-hub/notifications/ws-ticket`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/common/crc-dispositions`, `/marketing/templates/internal/merge-tag-category`, `/marketing/common/merge-tags-internals/Call`, `/core/common/grouping`, `/marketing/templates/internal/%7Bn%7D`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch").nth(0) /* POSITIONAL: 2 matches */` |
| Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| combobox:div@form | select | required |  options(2): Call, Task | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| Description | textarea | max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| combobox:div@form#2 | multiselect |  |  options(10+): 5, A branch new group, abc, adasdas, Adelaide, Adelaide MINI Garage, AdelaideBMW, AL Maddington, AL Melville, AL Midland | `page.locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| Subject | text | required max=247 |  | `page.locator(".ant-form-item:has(label[title=\"Subject\"]) input:not([type=hidden])")` |
| Content | textarea | required max=2000 |  | `page.locator(".ant-form-item:has(label[title=\"Content\"]) textarea")` |
| combobox:div@form#3 | select |  |  options(9+): zzzzz test, Z Thai Test, Will Call Back, wec-13819 vv, Waiting On Dealership, Voicemail, Vi test Disposition Other, Vehicle Not Eligible, Updated NSD (Greater than 12 weeks) | `page.locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |
| switch:button@main#2 | switch |  |  | `page.locator(".ant-switch").nth(1) /* POSITIONAL: 2 matches */` |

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
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/common/crc-dispositions` → 200
- GET `/marketing/templates/internal/merge-tag-category` → 200
- GET `/marketing/common/merge-tags-internals/Call` → 200
- GET `/core/common/grouping` → 200 ?fe
- GET `/marketing/templates/internal/%7Bn%7D` → 200

## Warnings
- unverified_interactive:5
