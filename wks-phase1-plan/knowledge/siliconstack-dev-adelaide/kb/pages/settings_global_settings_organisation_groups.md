# WeCRM
- URL: `/settings/global-settings/organisation-groups`
- Scanned: 2026-12-10T10:06:15.027Z · status: **ok** · verified locators: 20/23
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/dealer-groups`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(3): All Statuses, Active, Inactive | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@main#2 | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(4) /* POSITIONAL: 5 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Group | button | primary |  | `page.getByRole("button", { name: "Add Group", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Group Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Group Name" })` |
| No of Organisation | columnheader |  |  | `page.getByRole("columnheader", { name: "No of Organisation" })` |

## Tables
1. columns: Group Name | No of Organisation | Parent Group | Action
   - rows seen: 10, sortable: Group Name, No of Organisation, selection: false, pagination: true (Viewing 1-10 of 90)
   - row actions: more

## Transitions
- Add Group → `/settings/global-settings/organisation-groups/add`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/dealer-groups` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/dealer-groups` → 200

## Warnings
- unverified_interactive:3
