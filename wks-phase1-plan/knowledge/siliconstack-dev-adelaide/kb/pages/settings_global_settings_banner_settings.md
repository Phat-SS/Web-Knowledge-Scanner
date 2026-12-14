# WeCRM
- URL: `/settings/global-settings/banner-settings`
- Scanned: 2026-12-10T10:02:49.182Z · status: **partial** · verified locators: 21/24
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/common/grouping`, `/notification-hub/notifications/ws-ticket`, `/marketing/banner-galleries`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(5) /* POSITIONAL: 6 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Banner | button | primary |  | `page.getByRole("button", { name: "Add Banner", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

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
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/common/grouping` → 200 ?fe
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/banner-galleries` → 200 ?page&pageSize

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:3
