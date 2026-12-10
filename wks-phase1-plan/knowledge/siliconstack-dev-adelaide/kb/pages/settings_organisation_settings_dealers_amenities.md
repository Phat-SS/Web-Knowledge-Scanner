# WeCRM
- URL: `/settings/organisation-settings/dealers-amenities`
- Scanned: 2026-12-10T10:09:57.243Z · status: **ok** · verified locators: 22/25
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/core/version/latest`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/dealer/amenity-settings`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): All Category, Service, Sale, Both | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| checkbox:input@table-head | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 6 matches */` |
| combobox:div@main#2 | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Amenity | button | primary |  | `page.getByRole("button", { name: "Add Amenity", exact: true })` |
| Unselect All | button | disabled |  | `page.getByRole("button", { name: "Unselect All", exact: true })` |
| Remove From List | button | disabled |  | `page.getByRole("button", { name: "Remove From List", exact: true })` |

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
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/dealer/amenity-settings` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:3
