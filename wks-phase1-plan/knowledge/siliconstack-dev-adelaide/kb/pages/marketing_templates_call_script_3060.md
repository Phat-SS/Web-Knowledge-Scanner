# WeCRM
- URL: `/marketing/templates/call-script/3060`
- Scanned: 2026-12-10T10:20:36.757Z · status: **ok** · verified locators: 26/36
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/common/trigger-categories`, `/marketing/common/unlayer/merge-tags`, `/core/common/grouping`, `/notification-hub/notifications/ws-ticket`, `/marketing/templates/crc/%7Bn%7D`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch")` |
| Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Description | textarea | max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| generic:div@main | upload |  |  | `page.locator(".ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| button:span@main | upload |  |  | `page.locator(".ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| combobox:div@form | multiselect | required |  options(10+): Appointment Receipt, Appointment confirmation, BMW 3 Year Birthday, BMW M Run In Service Offer, BMW Safety Recall 2025, BMW Teleservice, BMW Teleservice Battery, BMW Teleservice Tyre, BMW/ MINI Service Thank You, BMW/ MINI Upcoming Service Reminder | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@form#2 | multiselect |  |  options(10+): 5, A branch new group, abc, adasdas, Adelaide, Adelaide MINI Garage, AdelaideBMW, AL Maddington, AL Melville, AL Midland | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| Priority | radio | required |  | `page.locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(0) /* POSITIONAL: 6 matches */` |
| Priority | radio | required |  | `page.locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(1) /* POSITIONAL: 6 matches */` |
| Priority | radio | required |  | `page.locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(2) /* POSITIONAL: 6 matches */` |
| Priority | radio | required |  | `page.locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(3) /* POSITIONAL: 6 matches */` |
| Priority | radio | required |  | `page.locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(4) /* POSITIONAL: 6 matches */` |
| Priority | radio | required |  | `page.locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(5) /* POSITIONAL: 6 matches */` |
| Increase Value | number | required |  | `page.locator("[aria-label=\"Increase Value\"]")` |
| Decrease Value | number | required |  | `page.locator("[aria-label=\"Decrease Value\"]")` |
| Call Expired After | number | required max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Call Expired After\"]) input:not([type=hidden])")` |
| Call Script | textarea | required |  | `page.locator(".ant-form-item:has(label[title=\"Call Script\"]) textarea")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |
| history | button |  |  | `page.getByRole("button", { name: "history" })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/common/trigger-categories` → 200
- GET `/marketing/common/unlayer/merge-tags` → 200
- GET `/core/common/grouping` → 200 ?fe
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/templates/crc/%7Bn%7D` → 200

## Warnings
- unverified_interactive:10
