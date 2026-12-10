# Create Organisation
- URL: `/settings/global-settings/organisation-management/create`
- Scanned: 2026-12-10T10:30:34.346Z · status: **partial** · verified locators: 32/36
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/core/common/organisation-status`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/common/state`, `/core/common/grouping`, `/notification-hub/notifications/ws-ticket`, `/core/organisations`
- Headings: Create Organisation

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(2) /* POSITIONAL: 4 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(13) /* POSITIONAL: 17 matches */` |
| Organisation Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Create Organisation\"))").locator(".ant-form-item:has(label[title=\"Organisation Name\"]) input:not([type=hidden])")` |
| License Number | text | max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Create Organisation\"))").locator(".ant-form-item:has(label[title=\"License Number\"]) input:not([type=hidden])")` |
| combobox:div@dialog:Create_Organisation | multiselect |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Create Organisation\"))").locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Create | button | primary |  | `page.getByRole("button", { name: "Create", exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| Download | button | primary |  | `page.getByRole("button", { name: "Download", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Create | button | primary |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Create Organisation\"))").getByRole("button", { name: "Create" })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Credit | columnheader |  |  | `page.getByRole("columnheader", { name: "Credit" })` |
| State | columnheader |  |  | `page.getByRole("columnheader", { name: "State" })` |
| Last Updated On | columnheader |  |  | `page.getByRole("columnheader", { name: "Last Updated On" })` |
| Activated On | columnheader |  |  | `page.locator("th:has(:text-is(\"Activated On\"))")` |
| Deactivated On | columnheader |  |  | `page.getByRole("columnheader", { name: "Deactivated On" })` |
| Created On | columnheader |  |  | `page.getByRole("columnheader", { name: "Created On" })` |
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |

## Tables
1. columns: Name | Credit | State | Last Updated On | Activated On | Deactivated On | Created On | Name
   - rows seen: 20, sortable: Name, Credit, State, Last Updated On, Activated On, Deactivated On, Created On, Name, selection: false, pagination: true (Viewing 1-10 of 305)
   - row actions: none

## Transitions
- Create → `/settings/global-settings/organisation-management/create`
- Filters → `/settings/global-settings/organisation-management`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/common/organisation-status` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/common/state` → 200 ?fe
- GET `/core/common/grouping` → 200 ?type
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/organisations` → 200 ?page&pageSize

## Warnings
- select_probe_failed:combobox:div@main
- select_probe_failed:combobox:div@dialog:Create_Organisation
- unverified_interactive:4
