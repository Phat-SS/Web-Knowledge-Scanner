# Create Variable Mapping
- URL: `/settings/global-settings/variable-management/create`
- Scanned: 2026-12-10T10:32:18.998Z · status: **partial** · verified locators: 29/33
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/marketing/variable-mappings`, `/notification-hub/notifications/unread-count`, `/marketing/common/group-variables`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`
- Headings: Create Variable Mapping

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| select input | select |  |  | `page.locator(".ant-select.select-input")` |
| SelectInputV2 | select |  |  options(10+): All Group, Amenity, Coupon, Customer, Dealership, ImageHelper, Lead, Loyalty, Organisation, Other | `page.locator(".ant-select.SelectInputV2")` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(2) /* POSITIONAL: 5 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(5) /* POSITIONAL: 9 matches */` |
| combobox:div@dialog:Create_Variable_Mapping | select | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Create Variable Mapping\"))").locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@dialog:Create_Variable_Mapping#2 | select | required disabled |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Create Variable Mapping\"))").locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| Variable Name | text | required max=150 |  | `page.locator("input[name=\"name\"]")` |
| Description | textarea | max=255 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Create Variable Mapping\"))").locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Create | button | primary |  | `page.getByRole("button", { name: "Create", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Variable Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Variable Name" })` |
| Group | columnheader |  |  | `page.getByRole("columnheader", { name: "Group" })` |
| Description | columnheader |  |  | `page.getByRole("columnheader", { name: "Description" })` |
| Mapping Field | columnheader |  |  | `page.getByRole("columnheader", { name: "Mapping Field" })` |

## Tables
1. columns: Variable Name | Group | Description | Mapping Field | Action | Action
   - rows seen: 20, sortable: Variable Name, Group, Description, Mapping Field, selection: false, pagination: true (Viewing 1-10 of 27)
   - row actions: more

## Transitions
- Create → `/settings/global-settings/variable-management/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/marketing/variable-mappings` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/group-variables` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:select_input@main
- select_probe_failed:combobox:div@dialog:Create_Variable_Mapping
- unverified_interactive:4
