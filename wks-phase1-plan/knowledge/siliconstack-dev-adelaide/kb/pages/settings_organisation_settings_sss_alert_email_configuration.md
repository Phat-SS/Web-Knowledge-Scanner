# WeCRM
- URL: `/settings/organisation-settings/sss-alert-email-configuration`
- Scanned: 2026-12-10T10:13:56.573Z · status: **ok** · verified locators: 18/20
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/organisations/informations`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@card | multiselect |  |  options(2): [email], [email] | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@card#2 | multiselect |  |  options(0):  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/organisations/informations` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:2
