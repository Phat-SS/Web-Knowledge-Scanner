# WeCRM
- URL: `/reports/global-reports/task-management-report`
- Scanned: 2026-12-10T09:57:40.815Z · status: **ok** · verified locators: 18/18
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/common/trigger-departments`, `/task-management/common/all-task-types`, `/marketing/common/cg-categories`, `/task-management/common/filter-assigned-users-global`, `/report/report-list`, `/core/common/organization`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Agent Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Agent Name" })` |

## Tables
1. columns: Agent Name | OSB | EML | SMS | TOTALS | Completed | In Progress | Completed | In Progress | Completed | In Progress | Completed | In Progress
   - rows seen: 0, sortable: Agent Name, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/trigger-departments` → 200
- GET `/task-management/common/all-task-types` → 200
- GET `/marketing/common/cg-categories` → 200
- GET `/task-management/common/filter-assigned-users-global` → 200
- GET `/report/report-list` → 200
- GET `/core/common/organization` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
