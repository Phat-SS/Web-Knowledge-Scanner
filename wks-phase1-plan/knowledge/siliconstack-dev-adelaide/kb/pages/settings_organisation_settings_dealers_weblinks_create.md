# Add Weblink
- URL: `/settings/organisation-settings/dealers-weblinks/create`
- Scanned: 2026-12-10T10:35:29.966Z · status: **partial** · verified locators: 27/28
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/core/version/latest`, `/notification-hub/notifications/unread-count`, `/core/common/weblink-categories`, `/dealer/weblinks`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`
- Headings: Add Weblink

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@dialog:Add_Weblink | select | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Weblink\"))").locator(".ant-select")` |
| Weblink | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Weblink\"))").locator(".ant-form-item:has(label[title=\"Weblink\"]) input:not([type=hidden])")` |
| Description | textarea | max=255 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Weblink\"))").locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Weblink | button | primary |  | `page.getByRole("button", { name: "Add Weblink", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Weblink | columnheader |  |  | `page.getByRole("columnheader", { name: "Weblink" })` |
| Description | columnheader |  |  | `page.getByRole("columnheader", { name: "Description" })` |

## Tables
1. columns: Name | Weblink | Description | Action | Action
   - rows seen: 4, sortable: Name, Weblink, Description, selection: false, pagination: true (Viewing 1-2 of 2)
   - row actions: more

## Transitions
- Add Weblink → `/settings/organisation-settings/dealers-weblinks/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/common/weblink-categories` → 200
- GET `/dealer/weblinks` → 200 ?page&pageSize
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@main
- select_probe_failed:combobox:div@dialog:Add_Weblink
- unverified_interactive:1
