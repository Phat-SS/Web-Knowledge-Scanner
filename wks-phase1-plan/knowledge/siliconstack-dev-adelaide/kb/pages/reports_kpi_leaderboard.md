# WeCRM
- URL: `/reports/kpi-leaderboard`
- Scanned: 2026-12-10T09:57:57.912Z · status: **ok** · verified locators: 19/22
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/lms/kpi-leaderboards`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(1) /* POSITIONAL: 2 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Previous Period | button |  |  | `page.locator("[role=\"button\"],button").nth(6) /* POSITIONAL: 8 matches */` |
| Next period | button |  |  | `page.locator("[role=\"button\"],button").nth(7) /* POSITIONAL: 8 matches */` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Monthly | tab |  |  | `page.getByRole("tab", { name: "Monthly", exact: true })` |
| Quarterly | tab |  |  | `page.getByRole("tab", { name: "Quarterly", exact: true })` |
| Yearly | tab |  |  | `page.getByRole("tab", { name: "Yearly", exact: true })` |

## Tables
1. columns: Rank | Sales Owner | New LeadWeight –% | OpportunitiesWeight –% | Test DriveWeight –% | Overall KPI | Result | Target | Actual | KPI pts | Target | Actual | KPI pts | Target | Actual | KPI pts | Rank | Sales Owner | Overall KPI | Result
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/lms/kpi-leaderboards` → 200 ?periodType&periodYear&periodNumber&page&pageSize
- GET `/report/report-list` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:3
