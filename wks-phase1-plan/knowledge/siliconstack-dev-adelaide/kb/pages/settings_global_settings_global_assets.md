# WeCRM
- URL: `/settings/global-settings/global-assets`
- Scanned: 2026-12-10T10:04:45.002Z · status: **ok** · verified locators: 20/23
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/assets/types`, `/core/common/grouping`, `/marketing/assets`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search by file name or author | text | max=150 |  | `page.getByPlaceholder("Search by file name or author", { exact: true })` |
| combobox:div@main | multiselect |  |  options(10+): All Grouping, 5 Grouping, A branch new group Grouping, abc Grouping, adasdas Grouping, Adelaide Grouping, Adelaide MINI Garage Organisation, AdelaideBMW Organisation, AL Maddington Grouping, AL Melville Grouping | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| combobox:div@main#2 | select |  |  options(4): Sort by: Newest to Oldest, Sort by: Oldest to Newest, Sort by: A-Z, Sort by: Z-A | `page.locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| combobox:div@main#3 | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Upload | button | primary |  | `page.getByRole("button", { name: "Upload", exact: true })` |

## Transitions
- Upload → `/settings/global-settings/global-assets/upload`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/assets/types` → 200
- GET `/core/common/grouping` → 200
- GET `/marketing/assets` → 200 ?count&page&pageSize&sort&fe
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/common/variables` → 200

## Warnings
- unverified_interactive:3
