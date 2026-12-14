# WeCRM
- URL: `/reports/duplicate-lead-report`
- Scanned: 2026-12-10T10:23:40.463Z · status: **partial** · verified locators: 21/21
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/identity/user-profile`, `/notification-hub/notifications/unread-count`, `/lms/common/sales-owner`, `/lms/common/managers`, `/report/report-list`, `/lms/leads/report/duplicate-lead`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Lead | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead" })` |
| First Created Date | columnheader |  |  | `page.getByRole("columnheader", { name: "First Created Date" })` |
| Duplicated Count | columnheader |  |  | `page.getByRole("columnheader", { name: "Duplicated Count" })` |

## Tables
1. columns: Lead | First Created Date | Duplicated Count
   - rows seen: 0, sortable: Lead, First Created Date, Duplicated Count, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/identity/user-profile` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/lms/common/sales-owner` → 200
- GET `/lms/common/managers` → 200
- GET `/report/report-list` → 200
- GET `/lms/leads/report/duplicate-lead` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:filters@main
