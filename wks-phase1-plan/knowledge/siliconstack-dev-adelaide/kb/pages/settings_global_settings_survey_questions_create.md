# WeCRM
- URL: `/settings/global-settings/survey-questions/create`
- Scanned: 2026-12-10T10:31:42.855Z · status: **partial** · verified locators: 23/26
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/user-profile`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`, `/notification-hub/notifications/unread-count`, `/marketing/common/templates/surveys`, `/marketing/common/survey-question-types`, `/core/common/grouping`, `/marketing/common/trigger-categories/surveys`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch")` |
| Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Description | textarea |  |  | `page.locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| combobox:div@card | multiselect |  |  options(10+): 5, A branch new group, abc, adasdas, Adelaide, Adelaide MINI Garage, AdelaideBMW, AL Maddington, AL Melville, AL Midland | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| combobox:div@card#2 | multiselect |  |  options(10+): Purchase follow up, Vehicle Accessories, Customer Birthday, Vehicle Anniversary, Warranty Notification, Pre-service to Sales, Post-service to Sales, Trade Cycle, Appointment confirmation, Service Reminder | `page.locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| combobox:div@card#3 | select | required |  options(10+): API Automation Test N[number] - Survey, czxcxzcxz, Thai etst, Test Survey VW, acx, survey test 2(1), test survey, Thai test servey campaign(1), Thai test servey Touchpoint, Andy survey | `page.locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add A Question | button | primary |  | `page.getByRole("button", { name: "Add A Question", exact: true })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Preview | button | disabled |  | `page.getByRole("button", { name: "Preview", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/templates/surveys` → 200
- GET `/marketing/common/survey-question-types` → 200
- GET `/core/common/grouping` → 200 ?fe
- GET `/marketing/common/trigger-categories/surveys` → 200

## Warnings
- opener_no_overlay:button:add_a_question@card
- unverified_interactive:3
