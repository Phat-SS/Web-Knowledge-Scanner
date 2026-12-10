# WeCRM
- URL: `/settings/global-settings/crc-disposition`
- Scanned: 2026-12-10T10:03:41.167Z · status: **partial** · verified locators: 27/30
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/crc-dispositions`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select")` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 4 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Call Centre Disposition | button | primary |  | `page.getByRole("button", { name: "Add Call Centre Disposition", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Description | columnheader |  |  | `page.getByRole("columnheader", { name: "Description" })` |
| Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Type" })` |

## Tables
1. columns: Name | Description | Type | Status | Feedback | Action | Action
   - rows seen: 20, sortable: Name, Description, Type, selection: false, pagination: true (Viewing 1-10 of 177)
   - row actions: more

## Dialog: Add Call Centre Disposition
Open with: `page.getByRole("button", { name: "Add Call Centre Disposition", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Call Centre Disposition\"))").locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Description | text | max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Call Centre Disposition\"))").locator(".ant-form-item:has(label[title=\"Description\"]) input:not([type=hidden])")` |
| combobox:div@dialog:Add_Call_Centre_Disposition | select |  |  options(3): Sales & Service, Sales, Service | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Call Centre Disposition\"))").locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@dialog:Add_Call_Centre_Disposition#2 | select |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Call Centre Disposition\"))").locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/crc-dispositions` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@dialog:Add_Call_Centre_Disposition#2
- unverified_interactive:1
