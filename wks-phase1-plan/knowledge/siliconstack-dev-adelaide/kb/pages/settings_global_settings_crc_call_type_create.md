# Add Call Centre Call Type
- URL: `/settings/global-settings/crc-call-type/create`
- Scanned: 2026-12-10T10:28:06.238Z · status: **partial** · verified locators: 26/27
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/crc-call-types`, `/notification-hub/notifications/ws-ticket`
- Headings: Add Call Centre Call Type

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select")` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 6 matches */` |
| Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Call Centre Call Type\"))").locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Description | text | max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Call Centre Call Type\"))").locator(".ant-form-item:has(label[title=\"Description\"]) input:not([type=hidden])")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Call Centre Call Type | button | primary |  | `page.getByRole("button", { name: "Add Call Centre Call Type", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Description | columnheader |  |  | `page.getByRole("columnheader", { name: "Description" })` |

## Tables
1. columns: Name | Description | Action | Action
   - rows seen: 20, sortable: Name, Description, selection: false, pagination: true (Viewing 1-10 of 25)
   - row actions: more

## Transitions
- Add Call Centre Call Type → `/settings/global-settings/crc-call-type/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/crc-call-types` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@main
- unverified_interactive:1
