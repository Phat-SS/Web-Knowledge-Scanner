# Monthly KPI plans
- URL: `/settings/organisation-settings/kpi-setup`
- Scanned: 2026-12-10T10:10:44.821Z · status: **ok** · verified locators: 21/21
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/lms/kpi-plans`, `/notification-hub/notifications/ws-ticket`
- Headings: Monthly KPI plans

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Monthly | radio |  |  | `page.getByLabel("Monthly", { exact: true })` |
| Quarterly | radio |  |  | `page.getByLabel("Quarterly", { exact: true })` |
| Yearly | radio |  |  | `page.getByLabel("Yearly", { exact: true })` |
| Search plans | text | max=150 |  | `page.getByPlaceholder("Search plans", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| New KPI Plan | button | primary |  | `page.getByRole("button", { name: "New KPI Plan" })` |

## Tables
1. (card "Monthly KPI plans") columns: Plan | Period | Sales owners | Last Updated | Status
   - rows seen: 0 (empty state), sortable: none, selection: false, pagination: false
   - row actions: none

## Transitions
- New KPI Plan → `/settings/organisation-settings/kpi-setup/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/lms/kpi-plans` → 200 ?periodType&page&pageSize&sort
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/lms/kpi-metrics` → 200
- GET `/lms/kpi-plans/period-availability` → 200 ?periodType&periodYear
