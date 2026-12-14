# WeCRM
- URL: `/settings/organisation-settings/setup-default-sale-owner`
- Scanned: 2026-12-10T10:13:30.154Z · status: **ok** · verified locators: 19/19
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/user-profile`, `/notification-hub/notifications/unread-count`, `/lms/lead-settings`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`, `/lms/common/default-salesowners`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@card | select |  |  options(8+): [email], [email], [email], [email], [email], [email], [email], [email] | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Save | button | disabled primary |  | `page.getByRole("button", { name: "Save", exact: true })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&_ee&tfd&ae&epn.percent_scrolled&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/lms/lead-settings` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/lms/common/default-salesowners` → 200
