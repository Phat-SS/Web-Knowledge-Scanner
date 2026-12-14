# WeCRM
- URL: `/marketing/campaign-manager/campaign-request/16160`
- Scanned: 2026-12-10T10:19:45.984Z · status: **partial** · verified locators: 20/28
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/notification-hub/notifications/ws-ticket`, `/marketing/common/campaign-blackouts`, `/marketing/common/unlayer/merge-tags`, `/marketing/campaign-entries/%7Bn%7D`, `/marketing/campaign-entries/%7Bn%7D/notes`, `/marketing/common/campaign-entries/%7Bn%7D/actions-performed`, `/marketing/common/campaign-entries/%7Bn%7D/actions-events`, `/marketing/campaign-entries/%7Bn%7D/selected-lists`, `/marketing/campaign-entries/%7Bn%7D/actions`, `/zns/profiles`, `/identity/common/suggest-approvers`, `/dealer/common/dealer-emails`, `/marketing/campaign-entries/%7Bn%7D/recommended-target-customers`, `/marketing/campaign-entries/%7Bn%7D/existing-target-customers`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| Save As Draft | button |  |  | `page.locator("[role=\"button\"],button").nth(4) /* POSITIONAL: 21 matches */` |
| Submit | button | disabled primary |  | `page.getByRole("button", { name: "Submit", exact: true })` |
| Edit | button |  |  | `page.getByRole("button", { name: "Edit", exact: true }).nth(0) /* POSITIONAL: 4 matches */` |
| Edit | button |  |  | `page.getByRole("button", { name: "Edit", exact: true }).nth(1) /* POSITIONAL: 4 matches */` |
| Edit | button |  |  | `page.getByRole("button", { name: "Edit", exact: true }).nth(2) /* POSITIONAL: 4 matches */` |
| Edit | button |  |  | `page.getByRole("button", { name: "Edit", exact: true }).nth(3) /* POSITIONAL: 4 matches */` |
| edit | button |  |  | `page.getByRole("button", { name: "edit" }).nth(4) /* POSITIONAL: 5 matches */` |
| comment | button |  |  | `page.getByRole("button", { name: "comment" }).nth(1) /* POSITIONAL: 2 matches */` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Email | tab |  |  | `page.getByRole("tab", { name: "Email", exact: true })` |
| SMS | tab |  |  | `page.getByRole("tab", { name: "SMS", exact: true })` |
| Call Centre Call | tab |  |  | `page.getByRole("tab", { name: "Call Centre Call", exact: true })` |

## Tab: SMS
Open with: `page.getByRole("tab", { name: "SMS", exact: true })`

## Tab: Call Centre Call
Open with: `page.getByRole("tab", { name: "Call Centre Call", exact: true })`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/common/campaign-blackouts` → 200 ?isGetAllFromNow
- GET `/marketing/common/unlayer/merge-tags` → 200
- GET `/marketing/campaign-entries/%7Bn%7D` → 200
- GET `/marketing/campaign-entries/%7Bn%7D/notes` → 200
- GET `/marketing/common/campaign-entries/%7Bn%7D/actions-performed` → 200
- GET `/marketing/common/campaign-entries/%7Bn%7D/actions-events` → 200
- GET `/marketing/campaign-entries/%7Bn%7D/selected-lists` → 200
- GET `/marketing/campaign-entries/%7Bn%7D/actions` → 200 ?page&pageSize
- GET `/zns/profiles` → 200 ?fe
- GET `/identity/common/suggest-approvers` → 200
- GET `/dealer/common/dealer-emails` → 200
- GET `/marketing/campaign-entries/%7Bn%7D/recommended-target-customers` → 200
- GET `/marketing/campaign-entries/%7Bn%7D/existing-target-customers` → 200
- GET `/marketing/campaign-entries/%7Bn%7D/template-preview` → 200

## Warnings
- opener_no_overlay:button:edit@card
- opener_no_overlay:button:edit@card#2
- opener_probe_failed:button:edit@card#3
- opener_probe_failed:button:edit@card#4
- opener_probe_failed:button:edit@main
- unverified_interactive:8
