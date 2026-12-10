# WeCRM
- URL: `/settings/global-settings/list-builder-components`
- Scanned: 2026-12-10T10:05:32.245Z · status: **partial** · verified locators: 40/50
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/core/version/latest`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/query-preset`, `/core/query-preset/setting-template/%7Bn%7D`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Object Field Category | checkbox | disabled |  | `page.getByLabel("Object Field Category", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| ellipsis | button |  |  | `page.getByRole("button", { name: "ellipsis" }).nth(0) /* POSITIONAL: 9 matches */` |
| ellipsis | button |  |  | `page.getByRole("button", { name: "ellipsis" }).nth(1) /* POSITIONAL: 9 matches */` |
| ellipsis | button |  |  | `page.getByRole("button", { name: "ellipsis" }).nth(2) /* POSITIONAL: 9 matches */` |
| ellipsis | button |  |  | `page.getByRole("button", { name: "ellipsis" }).nth(3) /* POSITIONAL: 9 matches */` |
| ellipsis | button |  |  | `page.getByRole("button", { name: "ellipsis" }).nth(4) /* POSITIONAL: 9 matches */` |
| ellipsis | button |  |  | `page.getByRole("button", { name: "ellipsis" }).nth(5) /* POSITIONAL: 9 matches */` |
| ellipsis | button |  |  | `page.getByRole("button", { name: "ellipsis" }).nth(6) /* POSITIONAL: 9 matches */` |
| ellipsis | button |  |  | `page.getByRole("button", { name: "ellipsis" }).nth(7) /* POSITIONAL: 9 matches */` |
| ellipsis | button |  |  | `page.getByRole("button", { name: "ellipsis" }).nth(8) /* POSITIONAL: 9 matches */` |
| Add New Preset | button |  |  | `page.getByRole("button", { name: "plus Add New Preset", exact: true })` |
| Cancel | button | disabled |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save Changes | button | disabled primary |  | `page.getByRole("button", { name: "Save Changes", exact: true })` |
| Configure | button | disabled |  | `page.locator("[role=\"button\"],button").nth(15) /* POSITIONAL: 18 matches */` |
| Expand All | button |  |  | `page.getByRole("button", { name: "column-height Expand All", exact: true })` |
| Collapse All | button |  |  | `page.getByRole("button", { name: "vertical-align-middle Collapse All", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Customer 38 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Customer 38", exact: true })` |
| Vehicle 74 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Vehicle 74", exact: true })` |
| Repair order 27 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Repair order 27", exact: true })` |
| Deal 23 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Deal 23", exact: true })` |
| Appointment 19 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Appointment 19", exact: true })` |
| Latest Package 7 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Latest Package 7", exact: true })` |
| Notification 20 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Notification 20", exact: true })` |
| Activity 9 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Activity 9", exact: true })` |
| Activity count 5 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Activity count 5", exact: true })` |
| Loyalty 8 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Loyalty 8", exact: true })` |
| Current Date 5 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Current Date 5", exact: true })` |
| Survey 6 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Survey 6", exact: true })` |
| Teleservice 11 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Teleservice 11", exact: true })` |
| Teleservice (BAT) 5 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Teleservice (BAT) 5", exact: true })` |
| Call Activity 3 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Call Activity 3", exact: true })` |
| Task 1 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Task 1", exact: true })` |
| Opt Out 6 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Opt Out 6", exact: true })` |
| Packages 7 | treeitem |  |  | `page.getByRole("treeitem", { name: "down Packages 7", exact: true })` |

Menu **ellipsis** items: Rename · Delete

Menu **ellipsis** items: Rename · Delete · Rename · Delete

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/query-preset` → 200
- GET `/core/query-preset/setting-template/%7Bn%7D` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- menu_probe_failed:button:ellipsis@main#2
- menu_probe_failed:button:ellipsis@main#3
- menu_probe_failed:button:ellipsis@main#5
- menu_probe_failed:button:ellipsis@main#6
- unverified_interactive:10
