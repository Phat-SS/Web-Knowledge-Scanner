# WeCRM
- URL: `/settings/organisation-settings/reviews-configuration`
- Scanned: 2026-12-10T10:12:49.777Z · status: **ok** · verified locators: 16/21
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/reviews/review-settings`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Connect | button |  |  | `page.getByRole("button", { name: "Connect", exact: true }).nth(0) /* POSITIONAL: 5 matches */` |
| Connect | button | disabled |  | `page.getByRole("button", { name: "Connect", exact: true }).nth(1) /* POSITIONAL: 5 matches */` |
| Connect | button | disabled |  | `page.getByRole("button", { name: "Connect", exact: true }).nth(2) /* POSITIONAL: 5 matches */` |
| Connect | button | disabled |  | `page.getByRole("button", { name: "Connect", exact: true }).nth(3) /* POSITIONAL: 5 matches */` |
| Connect | button | disabled |  | `page.getByRole("button", { name: "Connect", exact: true }).nth(4) /* POSITIONAL: 5 matches */` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/reviews/review-settings` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:5
