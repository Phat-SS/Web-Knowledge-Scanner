# WeCRM
- URL: `/marketing/campaign-calendar`
- Scanned: 2026-12-10T09:49:15.517Z · status: **ok** · verified locators: 25/30
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/notification-hub/notifications/ws-ticket`, `/marketing/common/cg-mediums`, `/marketing/common/cg-categories`, `/marketing/campaign-entries/calendar`, `/marketing/common/campaign-entries-status`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| radio:input@main | radio |  |  | `page.locator("input:not([type=hidden])").nth(1) /* POSITIONAL: 8 matches */` |
| radio:input@main#2 | radio |  |  | `page.locator("input:not([type=hidden])").nth(2) /* POSITIONAL: 8 matches */` |
| Week | radio |  |  | `page.getByLabel("Week", { exact: true })` |
| Month | radio |  |  | `page.getByLabel("Month", { exact: true })` |
| combobox:div@main | select |  |  options(9+): All Statuses, Draft, Review, Approval, Preflight Check, Launching, Launched, Failed, Cancelled | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| combobox:div@main#2 | select |  |  options(9+): All Medium Types, Call Centre, Email, Facebook, Instagram, Mail, SMS, whatsapp, ZNS | `page.locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| combobox:div@main#3 | select |  |  options(8): All Categories, Aftersales Marketing, Marketing - Sales, Parts, Accessories & Lifestyle Marketing, Service Marketing, Service Reminders & Proactive Care Communication, Service reminder, Technical Update | `page.locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| backward | button |  |  | `page.getByRole("button", { name: "backward" })` |
| caret-left | button |  |  | `page.getByRole("button", { name: "caret-left" })` |
| caret-right | button |  |  | `page.getByRole("button", { name: "caret-right" })` |
| forward | button |  |  | `page.getByRole("button", { name: "forward" })` |
| Today | button |  |  | `page.getByRole("button", { name: "Today", exact: true })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Create | link | primary |  | `page.getByRole("link", { name: "Create", exact: true })` |
| Request | link | primary |  | `page.getByRole("link", { name: "Request", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/common/cg-mediums` → 200
- GET `/marketing/common/cg-categories` → 200
- GET `/marketing/campaign-entries/calendar` → 200 ?Date
- GET `/marketing/common/campaign-entries-status` → 200 ?type

## Warnings
- unverified_interactive:5
