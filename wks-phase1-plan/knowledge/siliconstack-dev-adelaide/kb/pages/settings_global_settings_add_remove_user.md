# WeCRM
- URL: `/settings/global-settings/add-remove-user`
- Scanned: 2026-12-10T10:01:32.145Z · status: **partial** · verified locators: 24/29
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/user-profile`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/identity/common/roles`, `/identity/users`, `/core/version/latest`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| checkbox:input@table-head | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(18) /* POSITIONAL: 31 matches */` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(5) /* POSITIONAL: 6 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(30) /* POSITIONAL: 31 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add User | button | primary |  | `page.getByRole("button", { name: "Add User", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |
| Links With SSO | button | disabled primary |  | `page.locator("[role=\"button\"],button").nth(6) /* POSITIONAL: 7 matches */` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Job Title | columnheader |  |  | `page.getByRole("columnheader", { name: "Job Title" })` |
| Email | columnheader |  |  | `page.getByRole("columnheader", { name: "Email" })` |
| Access Level | columnheader |  |  | `page.getByRole("columnheader", { name: "Access Level" })` |
| Role Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Role Name" })` |
| Full Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Full Name" })` |

## Tables
1. columns: Full Name | Job Title | Email | Access Level | Role Name | Organisation | Last Login | Full Name
   - rows seen: 20, sortable: Full Name, Job Title, Email, Access Level, Role Name, Full Name, selection: true, pagination: true (Viewing 1-10 of 1562)
   - row actions: none

## Transitions
- Add User → `/settings/global-settings/add-remove-user/add-user`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/common/roles` → 200
- GET `/identity/users` → 200 ?page&pageSize
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/job-titles` → 200

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:5
