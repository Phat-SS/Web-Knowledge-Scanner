# WeCRM
- URL: `/settings/global-settings/automation-monitoring`
- Scanned: 2026-12-10T10:02:07.021Z · status: **partial** · verified locators: 18/24
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/user-profile`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`, `/marketing/triggers/batches/empty-batch`, `/marketing/triggers/batches/failed-null-recipients`, `/marketing/triggers/batches/automation-status-overview`, `/marketing/triggers/batches/not-generated`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(4) /* POSITIONAL: 9 matches */` |
| combobox:div@main#2 | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| textbox:input@main#2 | text |  |  | `page.locator("input:not([type=hidden])").nth(6) /* POSITIONAL: 9 matches */` |
| combobox:div@main#3 | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |
| textbox:input@main#3 | text |  |  | `page.locator("input:not([type=hidden])").nth(8) /* POSITIONAL: 9 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Refresh | button |  |  | `page.getByRole("button", { name: "reload Refresh", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Tables
1. columns: Batch Name | Dealership | Automation | Run Time
   - rows seen: 10, sortable: none, selection: false, pagination: true (Viewing 1-10 of 51)
   - row actions: none
2. columns: No | Contact ID | VIN | Dealership | Automation | Workflow | Email | Phone | Medium | Status | Reason
   - rows seen: 10, sortable: none, selection: false, pagination: true (Viewing 1-10 of 50)
   - row actions: none
3. columns: Batch Name | Dealership | Automation | Run Time
   - rows seen: 10, sortable: none, selection: false, pagination: true (Viewing 1-10 of 91)
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/triggers/batches/empty-batch` → 200 ?FromDate&ToDate&Page&PageNumber&PageSize
- GET `/marketing/triggers/batches/failed-null-recipients` → 200 ?FromDate&ToDate&Page&PageNumber&PageSize
- GET `/marketing/triggers/batches/automation-status-overview` → 200 ?FromDate&ToDate
- GET `/marketing/triggers/batches/not-generated` → 200 ?FromDate&ToDate&Page&PageNumber&PageSize

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:6
