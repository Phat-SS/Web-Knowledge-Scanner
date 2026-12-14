# Add Amenity
- URL: `/settings/organisation-settings/dealers-amenities/create`
- Scanned: 2026-12-10T10:35:09.354Z · status: **partial** · verified locators: 29/32
- Wait for: `.ant-spin-spinning` detached and GET `/task-management/task-reason/master`, `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/user-profile`, `/notification-hub/notifications/unread-count`, `/core/amenities`, `/identity/users/%7Bid%7D/dealerships-v2`, `/dealer/amenity-settings`, `/notification-hub/notifications/ws-ticket`
- Headings: Add Amenity

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| checkbox:input@table-head | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 10 matches */` |
| combobox:div@main#2 | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| combobox:div@dialog:Add_Amenity | select |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Amenity\"))").locator(".ant-select")` |
| Service | radio |  |  | `page.getByLabel("Service", { exact: true })` |
| Sale | radio |  |  | `page.getByLabel("Sale", { exact: true })` |
| Both | radio |  |  | `page.getByLabel("Both", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Amenity | button | primary |  | `page.getByRole("button", { name: "Add Amenity", exact: true })` |
| Unselect All | button | disabled |  | `page.getByRole("button", { name: "Unselect All", exact: true })` |
| Remove From List | button | disabled |  | `page.getByRole("button", { name: "Remove From List", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Amenity | columnheader |  |  | `page.getByRole("columnheader", { name: "Amenity" })` |
| Category | columnheader |  |  | `page.getByRole("columnheader", { name: "Category" })` |

## Tables
1. columns: Amenity | Category | Action | Action
   - rows seen: 2, sortable: Amenity, Category, selection: true, pagination: true (Viewing 1-1 of 1)
   - row actions: more

## Transitions
- Add Amenity → `/settings/organisation-settings/dealers-amenities/create`

## API calls observed
- GET `/task-management/task-reason/master` → 200
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/amenities` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/dealer/amenity-settings` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@main
- select_probe_failed:combobox:div@dialog:Add_Amenity
- unverified_interactive:3
