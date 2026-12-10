# WeCRM
- URL: `/task-management`
- Scanned: 2026-12-10T10:16:11.963Z · status: **partial** · verified locators: 32/33
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/task-management/common/task-priorities`, `/core/user-preset`, `/task-management/common/task-types`, `/task-management/common/filter-assigned-users`, `/task-management/common/assigned-users`, `/task-management/task/list-view`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): None, Status, Priority, Task Type | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Assigned To Me | button |  |  | `page.getByRole("button", { name: "Assigned To Me" })` |
| Response Waiting | button |  |  | `page.getByRole("button", { name: "Response Waiting" })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Task List | tab |  |  | `page.getByRole("tab", { name: "unordered-list Task List", exact: true })` |
| List | tab |  |  | `page.getByRole("tab", { name: "unordered-list List", exact: true })` |
| Board | tab |  |  | `page.getByRole("tab", { name: "sliders Board", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Task ID | columnheader |  |  | `page.getByRole("columnheader", { name: "Task ID" })` |
| Task Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Task Name" })` |
| caret-up | columnheader |  |  | `page.getByRole("columnheader", { name: "caret-up" }).nth(2) /* POSITIONAL: 9 matches */` |
| Batch Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Batch Name" })` |
| Assignee | columnheader |  |  | `page.getByRole("columnheader", { name: "Assignee" })` |
| Customer | columnheader |  |  | `page.getByRole("columnheader", { name: "Customer" })` |
| Create Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Create Date" })` |
| Due Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Due Date" })` |
| Priority | columnheader |  |  | `page.getByRole("columnheader", { name: "Priority" })` |

## Tables
1. columns: Task ID | Task Name | Batch Name | Assignee | Customer | Create Date | Due Date | Priority
   - rows seen: 0, sortable: Task ID, Task Name, , Batch Name, Assignee, Customer, Create Date, Due Date, Priority, selection: false, pagination: false
   - row actions: none

## Tab: Board
Open with: `page.getByRole("tab", { name: "sliders Board", exact: true })`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/task-management/common/task-priorities` → 200
- GET `/core/user-preset` → 200 ?type
- GET `/task-management/common/task-types` → 200 ?onlyAccessible
- GET `/task-management/common/filter-assigned-users` → 200
- GET `/task-management/common/assigned-users` → 200
- GET `/task-management/task/list-view` → 200 ?page&pageSize&fe&group
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:1
