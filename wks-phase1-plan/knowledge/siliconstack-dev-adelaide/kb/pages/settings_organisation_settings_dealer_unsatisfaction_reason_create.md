# Add Reason
- URL: `/settings/organisation-settings/dealer-unsatisfaction-reason/create`
- Scanned: 2026-12-10T10:34:45.534Z · status: **ok** · verified locators: 59/70
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/task-management/task-reason`, `/task-management/task-reason/master`, `/notification-hub/notifications/ws-ticket`
- Headings: Add Reason

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| Priority | radio | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Reason\"))").locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(0) /* POSITIONAL: 4 matches */` |
| Priority | radio | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Reason\"))").locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(1) /* POSITIONAL: 4 matches */` |
| Priority | radio | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Reason\"))").locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(2) /* POSITIONAL: 4 matches */` |
| Priority | radio | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Reason\"))").locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(3) /* POSITIONAL: 4 matches */` |
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| Issue Not Resolved | checkbox |  |  | `page.getByLabel("Issue Not Resolved", { exact: true })` |
| Unfriendly or Unprofessional Staff | checkbox |  |  | `page.getByLabel("Unfriendly or Unprofessional Staff", { exact: true })` |
| High Service Cost | checkbox |  |  | `page.getByLabel("High Service Cost", { exact: true })` |
| Poor Service Quality | checkbox |  |  | `page.getByLabel("Poor Service Quality", { exact: true })` |
| Bad Service | checkbox |  |  | `page.getByLabel("Bad Service", { exact: true })` |
| Long Waiting Time | checkbox |  |  | `page.getByLabel("Long Waiting Time", { exact: true })` |
| Problem Not Resolved | checkbox |  |  | `page.getByLabel("Problem Not Resolved", { exact: true })` |
| Lack of Communication | checkbox |  |  | `page.getByLabel("Lack of Communication", { exact: true })` |
| Service Delay | checkbox |  |  | `page.getByLabel("Service Delay", { exact: true })` |
| Incorrect Service Provided | checkbox |  |  | `page.getByLabel("Incorrect Service Provided", { exact: true })` |
| Lack of Staff Knowledge | checkbox |  |  | `page.getByLabel("Lack of Staff Knowledge", { exact: true })` |
| Phú nè phú 1111 | checkbox |  |  | `page.getByLabel("Phú nè phú 1111", { exact: true })` |
| Phú11111111111 | checkbox |  |  | `page.getByLabel("Phú11111111111", { exact: true })` |
| Test 1072 + 1141 version 2 | checkbox |  |  | `page.getByLabel("Test 1072 + 1141 version 2", { exact: true })` |
| Test phú 111111111111111111111111111111111 | checkbox |  |  | `page.getByLabel("Test phú 111111111111111111111111111111111", { exact: true })` |
| Test | checkbox |  |  | `page.getByLabel("Test", { exact: true })` |
| hmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhfffffffffffffffffffffffffff | checkbox |  |  | `page.getByLabel("hmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhfffffffffffffffffffffffffff", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Reason | button | primary |  | `page.getByRole("button", { name: "Add Reason", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Reason | columnheader |  |  | `page.getByRole("columnheader", { name: "Reason" })` |
| Priority | columnheader |  |  | `page.getByRole("columnheader", { name: "Priority" })` |

## Tables
1. columns: Reason | Priority | Action
   - rows seen: 0, sortable: Reason, Priority, selection: false, pagination: false
   - row actions: none

## Dialog: Add Reason
Open with: `page.getByRole("button", { name: "Add Reason", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Priority | radio | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Reason\"))").locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(0) /* POSITIONAL: 4 matches */` |
| Priority | radio | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Reason\"))").locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(1) /* POSITIONAL: 4 matches */` |
| Priority | radio | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Reason\"))").locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(2) /* POSITIONAL: 4 matches */` |
| Priority | radio | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Reason\"))").locator(".ant-form-item:has(label[title=\"Priority\"]) input:not([type=hidden])").nth(3) /* POSITIONAL: 4 matches */` |
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| Issue Not Resolved | checkbox |  |  | `page.getByLabel("Issue Not Resolved", { exact: true })` |
| Unfriendly or Unprofessional Staff | checkbox |  |  | `page.getByLabel("Unfriendly or Unprofessional Staff", { exact: true })` |
| High Service Cost | checkbox |  |  | `page.getByLabel("High Service Cost", { exact: true })` |
| Poor Service Quality | checkbox |  |  | `page.getByLabel("Poor Service Quality", { exact: true })` |
| Bad Service | checkbox |  |  | `page.getByLabel("Bad Service", { exact: true })` |
| Long Waiting Time | checkbox |  |  | `page.getByLabel("Long Waiting Time", { exact: true })` |
| Problem Not Resolved | checkbox |  |  | `page.getByLabel("Problem Not Resolved", { exact: true })` |
| Lack of Communication | checkbox |  |  | `page.getByLabel("Lack of Communication", { exact: true })` |
| Service Delay | checkbox |  |  | `page.getByLabel("Service Delay", { exact: true })` |
| Incorrect Service Provided | checkbox |  |  | `page.getByLabel("Incorrect Service Provided", { exact: true })` |
| Lack of Staff Knowledge | checkbox |  |  | `page.getByLabel("Lack of Staff Knowledge", { exact: true })` |
| Phú nè phú 1111 | checkbox |  |  | `page.getByLabel("Phú nè phú 1111", { exact: true })` |
| Phú11111111111 | checkbox |  |  | `page.getByLabel("Phú11111111111", { exact: true })` |
| Test 1072 + 1141 version 2 | checkbox |  |  | `page.getByLabel("Test 1072 + 1141 version 2", { exact: true })` |
| Test phú 111111111111111111111111111111111 | checkbox |  |  | `page.getByLabel("Test phú 111111111111111111111111111111111", { exact: true })` |
| Test | checkbox |  |  | `page.getByLabel("Test", { exact: true })` |
| hmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhfffffffffffffffffffffffffff | checkbox |  |  | `page.getByLabel("hmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhmhfffffffffffffffffffffffffff", { exact: true })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "loading Add", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/task-management/task-reason` → 200 ?page&pageSize
- GET `/task-management/task-reason/master` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:6
