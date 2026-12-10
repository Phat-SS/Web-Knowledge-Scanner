# OverviewTotal Sent: 38
- URL: `/reports/click-through`
- Scanned: 2026-12-10T09:53:03.200Z · status: **ok** · verified locators: 26/26
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/organisations/informations`, `/report/report-list`, `/marketing/common/click-through-category-types`, `/marketing/common/click-through-campaigns`, `/notification-hub/notifications/ws-ticket`
- Headings: OverviewTotal Sent: 38 · Email Performance · Email Activity Breakdown

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| combobox:div@main | select |  |  options(9+): All, Campaign, Appointment confirmation, Appointment Receipt, Batteries Due, BMW 3 Year Birthday, BMW/MINI 3 Year Birthday, BMW/MINI 3G Service Reminder Journey, BMW/MINI 3G Service Reminder (5 - 10 Years) | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Clear Filter | button | disabled |  | `page.getByRole("button", { name: "Clear Filter", exact: true })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Delivered | link |  |  | `page.getByRole("link", { name: "Delivered", exact: true })` |
| Opened | link |  |  | `page.getByRole("link", { name: "Opened", exact: true })` |
| Clicked | link |  |  | `page.getByRole("link", { name: "Clicked", exact: true })` |
| Unique Clicks | link |  |  | `page.getByRole("link", { name: "Unique Clicks", exact: true })` |
| Unsubscribed | link |  |  | `page.getByRole("link", { name: "Unsubscribed", exact: true })` |
| Bounced | link |  |  | `page.getByRole("link", { name: "Bounced", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/organisations/informations` → 200
- GET `/report/report-list` → 200
- GET `/marketing/common/click-through-category-types` → 200
- GET `/marketing/common/click-through-campaigns` → 200 ?StartDate&EndDate
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
- GET `/notification-hub/notifications/ws-ticket` → 200
