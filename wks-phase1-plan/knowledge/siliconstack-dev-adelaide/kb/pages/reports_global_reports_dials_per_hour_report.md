# WeCRM
- URL: `/reports/global-reports/dials-per-hour-report`
- Scanned: 2026-12-10T09:54:53.386Z · status: **ok** · verified locators: 21/23
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/self/operations`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/report/report-list`, `/marketing/crc/manage-reps/dealer-agents`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| dealer select input | multiselect |  |  options(9+): All, Adelaide MINI Garage, AdelaideBMW, Albany World of Cars, Astra Cilandak, Astra Cilandak (MINI ), Astra Denpasar, Astra Denpasar (MINI Service), Astra Makassar | `page.locator(".ant-select.dealer-select-input")` |
| agent select input | multiselect |  |  options(8+): All, Ai Vo 1, Alex Nguyen 3, An Mao, Avery SM1, Call Center Rep, Chou Ha Ha 📲, Cuong ALR | `page.locator(".ant-select.agent-select-input")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button | primary |  | `page.getByRole("button", { name: "download Export", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | `page.locator("[role=\"columnheader\"],th").nth(0) /* POSITIONAL: 4 matches */` |
| Agent | columnheader |  |  | `page.locator("th:has(:text-is(\"Agent\"))").nth(1) /* POSITIONAL: 2 matches */` |

## Tables
1. columns: Agent | Average | Agent | Average
   - rows seen: 0, sortable: Agent, Agent, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/report/report-list` → 200
- GET `/marketing/crc/manage-reps/dealer-agents` → 200 ?fe
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/organization` → 200

## Warnings
- unverified_interactive:2
