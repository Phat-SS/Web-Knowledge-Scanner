# WeCRM
- URL: `/marketing/list-builder`
- Scanned: 2026-12-10T09:50:29.993Z · status: **partial** · verified locators: 24/26
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/common/lb-status`, `/marketing/common/lb-save-queries`, `/marketing/common/lb-types`, `/marketing/common/lb-updators`, `/marketing/list-builders`, `/marketing/common/lb-creators`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(5) /* POSITIONAL: 6 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(12) /* POSITIONAL: 13 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| New List | button | primary |  | `page.getByRole("button", { name: "New List", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Lists | columnheader |  |  | `page.getByRole("columnheader", { name: "Lists" })` |
| Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Type" })` |
| Contacts | columnheader |  |  | `page.getByRole("columnheader", { name: "Contacts" })` |
| Saved Query | columnheader |  |  | `page.getByRole("columnheader", { name: "Saved Query" })` |
| Last Updated | columnheader |  |  | `page.getByRole("columnheader", { name: "Last Updated" })` |

## Tables
1. columns: Lists | Type | Contacts | Saved Query | Last Updated | Action
   - rows seen: 10, sortable: Lists, Type, Contacts, Saved Query, Last Updated, selection: false, pagination: true (Viewing 1-10 of 1118)
   - row actions: check, more

## Transitions
- New List → `/marketing/list-builder/new-list`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/lb-status` → 200
- GET `/marketing/common/lb-save-queries` → 200
- GET `/marketing/common/lb-types` → 200
- GET `/marketing/common/lb-updators` → 200
- GET `/marketing/list-builders` → 200 ?page&pageSize
- GET `/marketing/common/lb-creators` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:2
