# Campaigns by Category - Dealers comparison
- URL: `/reports/global-reports/global-campaign-count`
- Scanned: 2026-12-10T09:55:34.684Z · status: **ok** · verified locators: 19/19
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/report/report-list`, `/core/common/organization`, `/notification-hub/notifications/ws-ticket`
- Headings: Campaigns by Category - Dealers comparison · Breakdown by dealer and medium

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| By category | radio |  |  | `page.getByLabel("By category", { exact: true })` |
| By medium | radio |  |  | `page.getByLabel("By medium", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export CSV | button | primary |  | `page.getByRole("button", { name: "download Export CSV", exact: true })` |

Menu **Export CSV** items: By category · By medium

## Tables
1. (card "Breakdown by dealer and medium") columns: Campaign Type | Adelaide MINI Garage | AdelaideBMW | Albany World of Cars | Astra Cilandak | Astra Cilandak (MINI ) | Total | Campaign Type
   - rows seen: 12, sortable: none, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/report/report-list` → 200
- GET `/core/common/organization` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/report/report-list/execution/multi` → 200 ?name&crm_report_requestId body{parameters,reportId}
