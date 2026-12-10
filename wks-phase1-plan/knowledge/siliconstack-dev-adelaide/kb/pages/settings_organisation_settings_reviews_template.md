# WeCRM
- URL: `/settings/organisation-settings/reviews-template`
- Scanned: 2026-12-10T10:13:08.200Z · status: **ok** · verified locators: 22/23
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/reviews/review-templates`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select")` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 4 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Create New | button | primary |  | `page.getByRole("button", { name: "Create New", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Title | columnheader |  |  | `page.getByRole("columnheader", { name: "Title" })` |
| Updated By | columnheader |  |  | `page.getByRole("columnheader", { name: "Updated By" })` |
| Last Updated | columnheader |  |  | `page.getByRole("columnheader", { name: "Last Updated" })` |

## Tables
1. columns: Title | Response | Updated By | Last Updated | Action
   - rows seen: 10, sortable: Title, Updated By, Last Updated, selection: false, pagination: true (Viewing 1-10 of 63)
   - row actions: more

## Transitions
- Create New → `/settings/organisation-settings/reviews-template/create`

## API calls observed
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&_ee&_et&tfd&ae&epn.percent_scrolled
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/reviews/review-templates` → 200 ?page&pageSize
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:1
