# WeCRM
- URL: `/settings/global-settings/tag-management`
- Scanned: 2026-12-10T10:07:29.723Z · status: **ok** · verified locators: 24/25
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/self/operations`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/marketing/tags`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`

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
| Add Tag | button | primary |  | `page.getByRole("button", { name: "Add Tag", exact: true })` |

## Tables
1. columns: Name | Description | Action
   - rows seen: 10, sortable: none, selection: false, pagination: true (Viewing 1-10 of 58)
   - row actions: delete

## Dialog: Add Tag
Open with: `page.getByRole("button", { name: "Add Tag", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Tag\"))").locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Description | text | max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Tag\"))").locator(".ant-form-item:has(label[title=\"Description\"]) input:not([type=hidden])")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Submit | button | primary |  | `page.getByRole("button", { name: "Submit", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/tags` → 200 ?page&pageSize
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:1
