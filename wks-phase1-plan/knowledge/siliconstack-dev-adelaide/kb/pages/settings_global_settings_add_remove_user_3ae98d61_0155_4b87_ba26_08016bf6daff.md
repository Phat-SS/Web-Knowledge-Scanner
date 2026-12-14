# WeCRM
- URL: `/settings/global-settings/add-remove-user/3ae98d61-0155-4b87-ba26-08016bf6daff`
- Scanned: 2026-12-10T10:25:50.528Z · status: **ok** · verified locators: 76/172
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/common/job-titles`, `/identity/users/%7Bid%7D`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch").nth(0) /* POSITIONAL: 2 matches */` |
| generic:div@card | upload |  |  | `page.locator(".ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| button:span@card | upload |  |  | `page.locator(".ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| First Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"First Name\"]) input:not([type=hidden])")` |
| Last Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Last Name\"]) input:not([type=hidden])")` |
| Phone | text | max=16 |  | `page.locator(".ant-form-item:has(label[title=\"Phone\"]) input:not([type=hidden])")` |
| Email | text | required disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Email\"]) input:not([type=hidden])")` |
| combobox:div@card | select |  |  options(10+): Administration, Administration Co-Ordinator, Aftermarket Consultant, Aftermarket Manager, Aftersales Manager, Assistant General Manager, Assistant Manager, Assistant Service Manager, Brand Manager, Business Account Manager | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@card#2 | select | required disabled |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| Employee Code | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Employee Code\"]) input:not([type=hidden])")` |
| switch:button@card | switch |  |  | `page.locator(".ant-switch").nth(1) /* POSITIONAL: 2 matches */` |
| Strict Permanent | radio |  |  | `page.getByLabel("Strict Permanent", { exact: true })` |
| Strict Expiring | radio |  |  | `page.getByLabel("Strict Expiring", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Send Via Email | button | primary |  | `page.locator("[role=\"button\"],button").nth(6) /* POSITIONAL: 10 matches */` |
| Link With SSO | button | primary |  | `page.locator("[role=\"button\"],button").nth(7) /* POSITIONAL: 10 matches */` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| User Information | tab |  |  | `page.getByRole("tab", { name: "User Information", exact: true })` |
| Role & Permission | tab |  |  | `page.getByRole("tab", { name: "Role & Permission", exact: true })` |

## Tab: Role & Permission
Open with: `page.getByRole("tab", { name: "Role & Permission", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Assign Role | button | primary |  | `page.getByRole("button", { name: "Assign Role", exact: true })` |
| Role Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Role Name" })` |
| Organisation | columnheader |  |  | `page.getByRole("columnheader", { name: "Organisation" })` |
| Edit | button | primary |  | `page.getByRole("button", { name: "Edit", exact: true })` |
| Delete | button |  |  | `page.getByRole("button", { name: "Delete", exact: true })` |
| [Dashboard] - Dashboard | button |  |  | `page.getByRole("button", { name: "[Dashboard] - Dashboard" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(1) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(1) /* POSITIONAL: 88 matches */` |
| [Dashboard] - Reports | button |  |  | `page.getByRole("button", { name: "[Dashboard] - Reports" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(3) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(3) /* POSITIONAL: 88 matches */` |
| [Customers] - Customers List | button |  |  | `page.getByRole("button", { name: "[Customers] - Customers List" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(5) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(5) /* POSITIONAL: 88 matches */` |
| [Customers] - Customers Overview | button |  |  | `page.getByRole("button", { name: "[Customers] - Customers Overview" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(7) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(7) /* POSITIONAL: 88 matches */` |
| [Customers] - Customers Detail | button |  |  | `page.getByRole("button", { name: "[Customers] - Customers Detail" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(9) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(9) /* POSITIONAL: 88 matches */` |
| [Customers] - Customer Actions | button |  |  | `page.getByRole("button", { name: "[Customers] - Customer Actions" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(11) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(11) /* POSITIONAL: 88 matches */` |
| [Customers] - Customers History | button |  |  | `page.getByRole("button", { name: "[Customers] - Customers History" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(13) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(13) /* POSITIONAL: 88 matches */` |
| [Customers] - Customers Vehicle | button |  |  | `page.getByRole("button", { name: "[Customers] - Customers Vehicle" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(15) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(15) /* POSITIONAL: 88 matches */` |
| [Customers] - Loyalty | button |  |  | `page.getByRole("button", { name: "[Customers] - Loyalty" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(17) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(17) /* POSITIONAL: 88 matches */` |
| [Customers] - Survey & Feedback | button |  |  | `page.getByRole("button", { name: "[Customers] - Survey & Feedback" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(19) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(19) /* POSITIONAL: 88 matches */` |
| [Customers] - Change Log | button |  |  | `page.getByRole("button", { name: "[Customers] - Change Log" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(21) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(21) /* POSITIONAL: 88 matches */` |
| [Marketing] - Campaign Gallery | button |  |  | `page.getByRole("button", { name: "[Marketing] - Campaign Gallery" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(23) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(23) /* POSITIONAL: 88 matches */` |
| [Marketing] - Campaign Manager | button |  |  | `page.getByRole("button", { name: "[Marketing] - Campaign Manager" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(25) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(25) /* POSITIONAL: 88 matches */` |
| [Marketing] - Campaign Pipeline | button |  |  | `page.getByRole("button", { name: "[Marketing] - Campaign Pipeline" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(27) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(27) /* POSITIONAL: 88 matches */` |
| [Marketing] - List builder | button |  |  | `page.getByRole("button", { name: "[Marketing] - List builder" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(29) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(29) /* POSITIONAL: 88 matches */` |
| [Marketing] - Template Management | button |  |  | `page.getByRole("button", { name: "[Marketing] - Template Management" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(31) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(31) /* POSITIONAL: 88 matches */` |
| [Social Campaign] - Social Ads | button |  |  | `page.getByRole("button", { name: "[Social Campaign] - Social Ads" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(33) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(33) /* POSITIONAL: 88 matches */` |
| [Social Campaign] - Social Gallery | button |  |  | `page.getByRole("button", { name: "[Social Campaign] - Social Gallery" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(35) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(35) /* POSITIONAL: 88 matches */` |
| [Social Campaign] - Templates | button |  |  | `page.getByRole("button", { name: "[Social Campaign] - Templates" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(37) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(37) /* POSITIONAL: 88 matches */` |
| [Automations] - Touchpoint list | button |  |  | `page.getByRole("button", { name: "[Automations] - Touchpoint list" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(39) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(39) /* POSITIONAL: 88 matches */` |
| [Automations] - Work Flow | button |  |  | `page.getByRole("button", { name: "[Automations] - Work Flow" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(41) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(41) /* POSITIONAL: 88 matches */` |
| [Automations] - Notification | button |  |  | `page.getByRole("button", { name: "[Automations] - Notification" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(43) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(43) /* POSITIONAL: 88 matches */` |
| [Automations] - Recent Activity | button |  |  | `page.getByRole("button", { name: "[Automations] - Recent Activity" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(45) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(45) /* POSITIONAL: 88 matches */` |
| [Automations] - Approval Queue | button |  |  | `page.getByRole("button", { name: "[Automations] - Approval Queue" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(47) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(47) /* POSITIONAL: 88 matches */` |
| [Automations] - Report | button |  |  | `page.getByRole("button", { name: "[Automations] - Report" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(49) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(49) /* POSITIONAL: 88 matches */` |
| [Automations] - Settings | button |  |  | `page.getByRole("button", { name: "[Automations] - Settings" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(51) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(51) /* POSITIONAL: 88 matches */` |
| [Automations] - Change Log | button |  |  | `page.getByRole("button", { name: "[Automations] - Change Log" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(53) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(53) /* POSITIONAL: 88 matches */` |
| [Teleservice] - Ticket Review | button |  |  | `page.getByRole("button", { name: "[Teleservice] - Ticket Review" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(55) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(55) /* POSITIONAL: 88 matches */` |
| [Teleservice] - Dashboard | button |  |  | `page.getByRole("button", { name: "[Teleservice] - Dashboard" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(57) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(57) /* POSITIONAL: 88 matches */` |
| Review Management | button |  |  | `page.getByRole("button", { name: "Review Management" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(59) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(59) /* POSITIONAL: 88 matches */` |
| [Organisation Reports] - Organisation Reports | button |  |  | `page.getByRole("button", { name: "[Organisation Reports] - Organisation Reports" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(61) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(61) /* POSITIONAL: 88 matches */` |
| [Global Reports] - Global Reports | button |  |  | `page.getByRole("button", { name: "[Global Reports] - Global Reports" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(63) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(63) /* POSITIONAL: 88 matches */` |
| [Organisation Setting] - Configuration | button |  |  | `page.getByRole("button", { name: "[Organisation Setting] - Configuration" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(65) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(65) /* POSITIONAL: 88 matches */` |
| [Messsaging] - Messaging | button |  |  | `page.getByRole("button", { name: "[Messsaging] - Messaging" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(67) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(67) /* POSITIONAL: 88 matches */` |
| [Call Centre Call Dashboard] - Admin Dashboard | button |  |  | `page.getByRole("button", { name: "[Call Centre Call Dashboard] - Admin Dashboard" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(69) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(69) /* POSITIONAL: 88 matches */` |
| [Call Centre Call Dashboard] - Reps Dashboard | button |  |  | `page.getByRole("button", { name: "[Call Centre Call Dashboard] - Reps Dashboard" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(71) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(71) /* POSITIONAL: 88 matches */` |
| Lead Management | button |  |  | `page.getByRole("button", { name: "Lead Management" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(73) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(73) /* POSITIONAL: 88 matches */` |
| Global Search | button |  |  | `page.getByRole("button", { name: "Global Search" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(75) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(75) /* POSITIONAL: 88 matches */` |
| Task Management | button |  |  | `page.getByRole("button", { name: "Task Management" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(77) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(77) /* POSITIONAL: 88 matches */` |
| testAndy | button |  |  | `page.getByRole("button", { name: "testAndy" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(79) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(79) /* POSITIONAL: 88 matches */` |
| Communication Hub | button |  |  | `page.getByRole("button", { name: "Communication Hub" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(81) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(81) /* POSITIONAL: 88 matches */` |
| Notifications | button |  |  | `page.getByRole("button", { name: "Notifications" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(83) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(83) /* POSITIONAL: 88 matches */` |
| Document Management | button |  |  | `page.getByRole("button", { name: "Document Management" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(85) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(85) /* POSITIONAL: 88 matches */` |
| Aria | button |  |  | `page.getByRole("button", { name: "Aria" })` |
| close | button |  |  | `page.getByRole("button", { name: "close" }).nth(87) /* POSITIONAL: 88 matches */` |
| check | button |  |  | `page.getByRole("button", { name: "check" }).nth(87) /* POSITIONAL: 88 matches */` |
Table columns: Role Name | Organisation

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/common/job-titles` → 200
- GET `/identity/users/%7Bid%7D` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/identity/users/%7Bid%7D/roles` → 200 ?role&entityContext&roleEntityId

## Warnings
- unverified_interactive:8
