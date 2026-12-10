# WeCRM
- URL: `/automations/touchpoints`
- Scanned: 2026-12-10T09:44:13.263Z · status: **ok** · verified locators: 21/28
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/core/version/latest`, `/notification-hub/notifications/unread-count`, `/marketing/common/medium-types`, `/marketing/common/trigger-departments`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/triggers`, `/marketing/common/banner-galleries`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@card | select |  |  options(3): All Statuses, Active, Inactive | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@card#2 | select |  |  options(2): Sort: A_Z, Sort: Z_A | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| radio:input@card | radio |  |  | `page.locator("input:not([type=hidden])").nth(4) /* POSITIONAL: 6 matches */` |
| radio:input@card#2 | radio |  |  | `page.locator("input:not([type=hidden])").nth(5) /* POSITIONAL: 6 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| SERVICE 18/06/2026 - Alex tests: https://siliconstack.atlassian.net/browse/WES-1891 [AutoLeague] Hide Unneeded Org Accou | link |  |  | `page.locator("[role=\"link\"],a").nth(0) /* POSITIONAL: 7 matches */` |
| SALE 25-06-2026: Alex tests: https://siliconstack.atlassian.net/browse/WES-1941 Phone Email | link |  |  | `page.locator("[role=\"link\"],a").nth(1) /* POSITIONAL: 7 matches */` |
| CUSTOM Automation to Complete the Calls | link |  |  | `page.locator("[role=\"link\"],a").nth(2) /* POSITIONAL: 7 matches */` |
| SERVICE BMW M Performance Run-In Service Offer BMW M Performance Run-In Service Offer | link |  |  | `page.getByRole("link", { name: "SERVICE BMW M Performance Run-In Service Offer BMW M Performance Run-In Service Offer", exact: true })` |
| SERVICE BMW Teleservice Battery BMW Teleservice Battery | link |  |  | `page.getByRole("link", { name: "SERVICE BMW Teleservice Battery BMW Teleservice Battery", exact: true })` |
| SERVICE BMW Teleservice Tyre BMW Teleservice Tyre | link |  |  | `page.getByRole("link", { name: "SERVICE BMW Teleservice Tyre BMW Teleservice Tyre", exact: true })` |
| SERVICE BMW/MINI Check Control Message (CCM) BMW/MINI Check Control Message (CCM) | link |  |  | `page.getByRole("link", { name: "SERVICE BMW/MINI Check Control Message (CCM) BMW/MINI Check Control Message (CCM)", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/medium-types` → 200
- GET `/marketing/common/trigger-departments` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/triggers` → 200 ?page&pageSize&fe&sort
- GET `/marketing/common/banner-galleries` → 200 ?fe
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:7
