# WeCRM
- URL: `/marketing/templates/whats-app/3059`
- Scanned: 2026-12-10T10:20:54.945Z · status: **partial** · verified locators: 25/31
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/templates/whatsapp/%7Bn%7D/submissions`, `/marketing/common/trigger-categories`, `/marketing/common/merge-tags/communication-hub`, `/marketing/common/whatsapp/template-types`, `/marketing/common/unlayer/merge-tags`, `/notification-hub/notifications/ws-ticket`, `/core/common/grouping`, `/marketing/templates/whatsapp/%7Bn%7D`, `/marketing/templates/%7Bn%7D/tenants`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch")` |
| Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Description | textarea | max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| combobox:div@form | select | required |  options(3): Touchpoint, Campaign, Customer Reply | `page.locator(".ant-select").nth(0) /* POSITIONAL: 6 matches */` |
| combobox:div@form#2 | select | disabled |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 6 matches */` |
| combobox:div@form#3 | multiselect |  |  options(10+): 5, A branch new group, abc, adasdas, Adelaide, Adelaide MINI Garage, AdelaideBMW, AL Maddington, AL Melville, AL Midland | `page.locator(".ant-select").nth(2) /* POSITIONAL: 6 matches */` |
| combobox:div@form#4 | select | required |  options(3): Marketing, Utility, Authentication | `page.locator(".ant-select").nth(3) /* POSITIONAL: 6 matches */` |
| combobox:div@form#5 | select | required |  options(9+): Afrikaans, Albanian, Arabic, Azerbaijani, Bengali, Bulgarian, Catalan, Chinese (CHN), Chinese (HKG) | `page.locator(".ant-select").nth(4) /* POSITIONAL: 6 matches */` |
| combobox:div@form#6 | select |  |  options(5): Text, Image, Video, Document, Location | `page.locator(".ant-select").nth(5) /* POSITIONAL: 6 matches */` |
| Header | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Header\"]) input:not([type=hidden])")` |
| Footer | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Footer\"]) input:not([type=hidden])")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Button | button |  |  | `page.getByRole("button", { name: "Add Button" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |
| Submit | button | primary |  | `page.getByRole("button", { name: "Submit", exact: true })` |

Menu **Add Button** items: Custom · Visit website · Call on WhatsApp · Call Phone Number · Copy offer code

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/templates/whatsapp/%7Bn%7D/submissions` → 200
- GET `/marketing/common/trigger-categories` → 200
- GET `/marketing/common/merge-tags/communication-hub` → 200
- GET `/marketing/common/whatsapp/template-types` → 200
- GET `/marketing/common/unlayer/merge-tags` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/grouping` → 200 ?fe
- GET `/marketing/templates/whatsapp/%7Bn%7D` → 200
- GET `/marketing/templates/%7Bn%7D/tenants` → 200

## Warnings
- opener_no_overlay:button:add_button@main
- unverified_interactive:6
