# OverviewTotal Sent: 135
- URL: `/reports/campaign-roi/16010`
- Scanned: 2026-12-10T10:21:42.393Z · status: **ok** · verified locators: 34/34
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/sms/unread-count`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/notification-hub/notifications/ws-ticket`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/common/campaign-roi-sidebar/%7Bn%7D`, `/report/report-list`
- Headings: OverviewTotal Sent: 135 · Email Activity Breakdown · ROI Details

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@main | select |  |  options(5): One Week, Two Weeks, One Month, Two Months, Three Months | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Performance | tab |  |  | `page.getByRole("tab", { name: "Performance", exact: true })` |
| Recipients | tab |  |  | `page.getByRole("tab", { name: "Recipients", exact: true })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Opened | link |  |  | `page.getByRole("link", { name: "Opened", exact: true })` |
| Clicked | link |  |  | `page.getByRole("link", { name: "Clicked", exact: true })` |

## Tab: Recipients
Open with: `page.getByRole("tab", { name: "Recipients", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Download | button | primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |
| Activity Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Activity Name" })` |
| Customer Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Customer Name" })` |
| DMS ID | columnheader |  |  | `page.getByRole("columnheader", { name: "DMS ID" })` |
| Make | columnheader |  |  | `page.getByRole("columnheader", { name: "Make" })` |
| Model | columnheader |  |  | `page.getByRole("columnheader", { name: "Model" })` |
| Year | columnheader |  |  | `page.getByRole("columnheader", { name: "Year" })` |
| Link Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Link Type" })` |
| Open/Click Date Time | columnheader |  |  | `page.getByRole("columnheader", { name: "Open/Click Date Time" })` |
Table columns: Activity Name | Customer Name | DMS ID | Make | Model | Year | Email | Home Phone | Mobile Phone | Link Type | Open/Click Date Time | Action

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&_ee&tfd&ae&epn.percent_scrolled&_et
- GET `/core/version/latest` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/campaign-roi-sidebar/%7Bn%7D` → 200
- GET `/report/report-list` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
- GET `/marketing/common/email-events` → 200
- GET `/vehicle/common/vehicle-makes` → 200
- GET `/marketing/campaign-entries/%7Bn%7D/recipients` → 200 ?page&pageSize
