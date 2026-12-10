# WeCRM
- URL: `/settings/global-settings/variable-management`
- Scanned: 2026-12-10T10:08:13.286Z · status: **ok** · verified locators: 24/26
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/user-profile`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/variable-mappings`, `/marketing/common/group-variables`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| select input | select |  |  options(3): All Statuses, Active, Inactive | `page.locator(".ant-select.select-input")` |
| SelectInputV2 | select |  |  options(10+): All Group, Amenity, Coupon, Customer, Dealership, ImageHelper, Lead, Loyalty, Organisation, Other | `page.locator(".ant-select.SelectInputV2")` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(5) /* POSITIONAL: 6 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Create | button | primary |  | `page.getByRole("button", { name: "Create", exact: true })` |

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
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/variable-mappings` → 200 ?page&pageSize
- GET `/marketing/common/group-variables` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:2
