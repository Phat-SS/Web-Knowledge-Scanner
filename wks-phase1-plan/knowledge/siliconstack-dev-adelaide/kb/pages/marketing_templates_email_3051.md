# Hi{{ if customer.FirstName}} {{customer.FirstName}}, {{else}} customer, {{end}}
- URL: `/marketing/templates/email/3051`
- Scanned: 2026-12-10T10:21:22.832Z · status: **ok** · verified locators: 29/35
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/sms/unread-count`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/common/template-types`, `/marketing/common/trigger-categories`, `/marketing/common/merge-tags/communication-hub`, `/core/common/grouping`, `/notification-hub/notifications/ws-ticket`, `/marketing/templates/email/%7Bn%7D`
- Headings: Hi{{ if customer.FirstName}} {{customer.FirstName}}, {{else}} customer, {{end}}

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch")` |
| Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| combobox:div@card | select | required |  options(4): Wireframe, Touchpoint, Campaign, Customer Reply | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| Description | textarea | max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| combobox:div@card#2 | select | disabled |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| combobox:div@card#3 | multiselect |  |  options(10+): 5, A branch new group, abc, adasdas, Adelaide, Adelaide MINI Garage, AdelaideBMW, AL Maddington, AL Melville, AL Midland | `page.locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Click Map | button |  |  | `page.getByRole("button", { name: "Click Map", exact: true })` |
| Test Launch | button | primary |  | `page.getByRole("button", { name: "Test Launch", exact: true })` |
| button:button@card | button |  |  | `page.locator("[role=\"button\"],button").nth(6) /* POSITIONAL: 16 matches */` |
| button:button@card#2 | button |  |  | `page.locator("[role=\"button\"],button").nth(7) /* POSITIONAL: 16 matches */` |
| button:button@card#3 | button |  |  | `page.locator("[role=\"button\"],button").nth(8) /* POSITIONAL: 16 matches */` |
| close | button |  |  | `page.getByRole("button", { name: "close" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |
| download | button |  |  | `page.getByRole("button", { name: "download" })` |
| edit | button |  |  | `page.getByRole("button", { name: "edit" })` |
| file-search | button |  |  | `page.getByRole("button", { name: "file-search" })` |
| history | button |  |  | `page.getByRole("button", { name: "history" })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| BOOK YOUR SERVICE | link |  |  | `page.getByRole("link", { name: "BOOK YOUR SERVICE", exact: true })` |

## Transitions
- edit → `/design-template/3051/templates/email`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/template-types` → 200
- GET `/marketing/common/trigger-categories` → 200
- GET `/marketing/common/merge-tags/communication-hub` → 200
- GET `/core/common/grouping` → 200 ?fe
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/templates/email/%7Bn%7D` → 200
- GET `/marketing/common/ses-tags` → 200
- GET `/marketing/common/unlayer/merge-tags` → 200

## Warnings
- unverified_interactive:6
