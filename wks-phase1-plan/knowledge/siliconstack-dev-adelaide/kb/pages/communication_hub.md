# Communication Hub
- URL: `/communication-hub`
- Scanned: 2026-12-10T09:46:06.741Z · status: **ok** · verified locators: 20/20
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`, `/notification-hub/notifications/unread-count`, `/core/common/organization/reply-to-email`, `/communication-hub/api/v1/email-signatures`, `/communication-hub/api/v1/inbox/conversations`, `/identity/common/users-by-operation-code`
- Headings: Communication Hub

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/common/organization/reply-to-email` → 200
- GET `/communication-hub/api/v1/email-signatures` → 200
- GET `/communication-hub/api/v1/inbox/conversations` → 200 ?tab
- GET `/identity/common/users-by-operation-code` → 200 ?operationCode
