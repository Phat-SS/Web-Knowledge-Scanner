# WeCRM
- URL: `/reports/historical`
- Scanned: 2026-12-10T09:57:52.288Z · status: **ok** · verified locators: 19/22
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/organisations/informations`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Clear Filter | button | disabled |  | `page.getByRole("button", { name: "Clear Filter", exact: true })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| View Report | link |  |  | `page.getByRole("link", { name: "View Report", exact: true }).nth(0) /* POSITIONAL: 3 matches */` |
| View Report | link |  |  | `page.getByRole("link", { name: "View Report", exact: true }).nth(1) /* POSITIONAL: 3 matches */` |
| View Report | link |  |  | `page.getByRole("link", { name: "View Report", exact: true }).nth(2) /* POSITIONAL: 3 matches */` |

## API calls observed
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&_ee&_et&tfd&ae&epn.percent_scrolled
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/organisations/informations` → 200
- GET `/report/report-list` → 200
- POST `/report/report-list/execution` → 200 body{reportId,parameters}
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:3
