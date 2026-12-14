# WeCRM
- URL: `/settings/organisation-settings/organisation-template-assets`
- Scanned: 2026-12-10T10:12:26.468Z · status: **ok** · verified locators: 20/22
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/marketing/assets/types`, `/marketing/assets`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search by file name or author | text | max=150 |  | `page.getByPlaceholder("Search by file name or author", { exact: true })` |
| combobox:div@main | select |  |  options(4): Sort by: Newest to Oldest, Sort by: Oldest to Newest, Sort by: A-Z, Sort by: Z-A | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| combobox:div@main#2 | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Upload | button | primary |  | `page.getByRole("button", { name: "Upload", exact: true })` |

## Transitions
- Upload → `/settings/organisation-settings/organisation-template-assets/upload`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/assets/types` → 200
- GET `/marketing/assets` → 200 ?page&pageSize&sort&fe
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/identity/activity` → 200

## Warnings
- unverified_interactive:2
