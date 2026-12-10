# Add Banner
- URL: `/settings/global-settings/banner-settings/add`
- Scanned: 2026-12-10T10:27:33.558Z · status: **partial** · verified locators: 29/35
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`, `/core/common/grouping`, `/marketing/banner-galleries`
- Headings: Add Banner

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(2) /* POSITIONAL: 5 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(5) /* POSITIONAL: 11 matches */` |
| generic:div@dialog:Add_Banner | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Banner\"))").locator(".ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| button:span@dialog:Add_Banner | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Banner\"))").locator(".ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Banner\"))").locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| URL | text | max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Banner\"))").locator(".ant-form-item:has(label[title=\"URL\"]) input:not([type=hidden])")` |
| Description | textarea | max=255 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Banner\"))").locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| combobox:div@dialog:Add_Banner | select | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Banner\"))").locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| cg groupings | multiselect |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Banner\"))").locator(".ant-select.select-input__cg-groupings")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Banner | button | primary |  | `page.getByRole("button", { name: "Add Banner", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Select A File | button | primary |  | `page.getByRole("button", { name: "Select A File", exact: true })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Upload | button | primary |  | `page.getByRole("button", { name: "Upload", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Position | columnheader |  |  | `page.getByRole("columnheader", { name: "Position" })` |
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |

## Tables
1. columns: Name | Description | Position | Grouping | Action | Name
   - rows seen: 20, sortable: Name, Position, Name, selection: false, pagination: true (Viewing 1-10 of 25)
   - row actions: more

## Transitions
- Add Banner → `/settings/global-settings/banner-settings/add`
- Filters → `/settings/global-settings/banner-settings`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/grouping` → 200 ?fe
- GET `/marketing/banner-galleries` → 200 ?page&pageSize

## Warnings
- select_probe_failed:combobox:div@main
- select_probe_failed:combobox:div@dialog:Add_Banner
- select_probe_failed:combobox:cg_groupings@dialog:Add_Banner
- unverified_interactive:6
