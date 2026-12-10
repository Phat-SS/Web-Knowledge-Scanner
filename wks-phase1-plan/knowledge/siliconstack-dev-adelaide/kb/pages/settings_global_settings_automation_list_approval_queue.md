# WeCRM
- URL: `/settings/global-settings/automation-list-approval-queue`
- Scanned: 2026-12-10T10:01:50.067Z · status: **partial** · verified locators: 23/25
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/identity/user-profile`, `/marketing/common/approval-queue/automation-names`, `/core/version/latest`, `/notification-hub/notifications/ws-ticket`, `/core/common/organization`, `/marketing/triggers/all-batches`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| checkbox:input@table-head | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(4) /* POSITIONAL: 17 matches */` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select")` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(16) /* POSITIONAL: 17 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Batch Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Batch Name" })` |
| Dealer Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Dealer Name" })` |
| Automation | columnheader |  |  | `page.getByRole("columnheader", { name: "Automation" })` |
| Created on | columnheader |  |  | `page.getByRole("columnheader", { name: "Created on" })` |

## Tables
1. columns: Batch Name | Dealer Name | Automation | Created on | Email | SMS | Call | Mail | Social | Total Contact
   - rows seen: 10, sortable: Batch Name, Dealer Name, Automation, Created on, selection: true, pagination: true (Viewing 1-10 of 193)
   - row actions: more

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/user-profile` → 200
- GET `/marketing/common/approval-queue/automation-names` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/organization` → 200
- GET `/marketing/triggers/all-batches` → 200 ?page&fe&pageSize

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:2
