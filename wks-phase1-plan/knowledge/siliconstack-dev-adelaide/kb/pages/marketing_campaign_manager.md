# WeCRM
- URL: `/marketing/campaign-manager`
- Scanned: 2026-12-10T09:49:58.696Z · status: **partial** · verified locators: 24/28
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/marketing/common/cg-categories`, `/marketing/common/cg-mediums`, `/notification-hub/notifications/unread-count`, `/marketing/common/campaign-entries-status`, `/marketing/campaign-entries`, `/notification-hub/notifications/ws-ticket`, `/identity/users/%7Bid%7D/dealerships-v2`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| radio:input@main | radio |  |  | `page.locator("input:not([type=hidden])").nth(1) /* POSITIONAL: 11 matches */` |
| radio:input@main#2 | radio |  |  | `page.locator("input:not([type=hidden])").nth(2) /* POSITIONAL: 11 matches */` |
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(3) /* POSITIONAL: 4 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(10) /* POSITIONAL: 11 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Create | link | primary |  | `page.getByRole("link", { name: "Create", exact: true })` |
| Quick Setup | link | primary |  | `page.getByRole("link", { name: "Quick Setup", exact: true })` |
| Request | link | primary |  | `page.getByRole("link", { name: "Request", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Campaign Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Campaign Name" })` |
| Status | columnheader |  |  | `page.getByRole("columnheader", { name: "Status" })` |
| Launch Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Launch Date" })` |

## Tables
1. columns: Campaign Name | Medium | Status | Launch Date | Action
   - rows seen: 10, sortable: Campaign Name, Status, Launch Date, selection: false, pagination: true (Viewing 1-10 of 96)
   - row actions: mail, message, phone, edit, more

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/marketing/common/cg-categories` → 200
- GET `/marketing/common/cg-mediums` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/campaign-entries-status` → 200
- GET `/marketing/campaign-entries` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:4
