# WeCRM
- URL: `/marketing/templates`
- Scanned: 2026-12-10T09:51:19.737Z · status: **partial** · verified locators: 25/29
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/user-preset`, `/marketing/common/trigger-categories`, `/marketing/common/template-types`, `/core/common/grouping`, `/marketing/templates`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| radio:input@card | radio |  |  | `page.locator("input:not([type=hidden])").nth(2) /* POSITIONAL: 8 matches */` |
| radio:input@card#2 | radio |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 8 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Create | button | primary |  | `page.getByRole("button", { name: "Create", exact: true })` |
| Saved Presets | button |  |  | `page.getByRole("button", { name: "Saved Presets" })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Alex tests: SDR calls (WES-2239) TOUCHPOINT | link |  |  | `page.getByRole("link", { name: "Alex tests: SDR calls (WES-2239) TOUCHPOINT" })` |
| [CH-WhatsApp-Reply] Honda Service Reminder CUSTOMER-REPLY Draft | link |  |  | `page.locator("[role=\"link\"],a").nth(1) /* POSITIONAL: 7 matches */` |
| [CH-WhatsApp] Honda Service Reminder TOUCHPOINT Draft | link |  |  | `page.locator("[role=\"link\"],a").nth(2) /* POSITIONAL: 7 matches */` |
| [CH-SMS] Honda Service Reminder TOUCHPOINT | link |  |  | `page.getByRole("link", { name: "[CH-SMS] Honda Service Reminder TOUCHPOINT" })` |
| [CH-Email] Honda Service Reminder CUSTOMER-REPLY | link |  |  | `page.getByRole("link", { name: "[CH-Email] Honda Service Reminder CUSTOMER-REPLY" })` |
| [Automation-Email] Honda Service Reminder TOUCHPOINT | link |  |  | `page.getByRole("link", { name: "[Automation-Email] Honda Service Reminder TOUCHPOINT" })` |
| teadddaa CAMPAIGN | link |  |  | `page.getByRole("link", { name: "teadddaa CAMPAIGN" })` |

Menu **Saved Presets** items: Save Active Filters · MY FILTERS · Group SMS · Group Centre Call · Group Mail · Group Partial · Group Servey · Group Facebook · Group Instagram · Group Push Notification · Filter Task Type is Touchpoint · Filter Custom · Filter Dealers · Filter All Status · Filter Status Is Inactive · Integration Filters · Save Active Filters? · Custom · TEST · Test 01 · Internal

## Transitions
- Create → `/marketing/templates/add`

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
- GET `/core/user-preset` → 200 ?type
- GET `/marketing/common/trigger-categories` → 200
- GET `/marketing/common/template-types` → 200
- GET `/core/common/grouping` → 200 ?fe
- GET `/marketing/templates` → 200 ?page&pageSize&fe
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:filters@card
- unverified_interactive:4
