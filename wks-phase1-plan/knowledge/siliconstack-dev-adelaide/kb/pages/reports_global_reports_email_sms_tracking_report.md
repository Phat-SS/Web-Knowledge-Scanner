# WeCRM
- URL: `/reports/global-reports/email-sms-tracking-report`
- Scanned: 2026-12-10T09:55:17.149Z · status: **ok** · verified locators: 20/21
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Download | button | primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Email | tab |  |  | `page.getByRole("tab", { name: "Email", exact: true })` |
| SMS | tab |  |  | `page.getByRole("tab", { name: "SMS", exact: true })` |

## Tables
1. columns: Template | Sent | Delivered | Opened | Clicked | Unique Clicked | Unsubscribed | Bounced | Complaint | Failed | Return On Investment | Total Booking | ROs | Service Revenue | Sales | Sales Revenue
   - rows seen: 1, sortable: none, selection: false, pagination: true (Viewing 1-1 of 1)
   - row actions: none

## Tab: SMS
Open with: `page.getByRole("tab", { name: "SMS", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@main#2 | select |  |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
Table columns: Template | Sent | Delivered | Opened | Clicked | Unique Clicked | Unsubscribed | Bounced | Complaint | Failed | Return On Investment | Total Booking | ROs | Service Revenue | Sales | Sales Revenue
Table columns: Template | Sent | Failed | Opted Out | Untracked | Return On Investment | Total Booking | ROs | Service Revenue | Sales | Sales Revenue

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/report/report-list` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
