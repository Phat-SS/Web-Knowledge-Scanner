# WeCRM
- URL: `/settings/organisation-settings/reason-management`
- Scanned: 2026-12-10T10:12:43.755Z · status: **ok** · verified locators: 20/20
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/dealer/crc-settings/reasons`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Reason | button | primary |  | `page.getByRole("button", { name: "Add Reason", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Reason | columnheader |  |  | `page.getByRole("columnheader", { name: "Reason" })` |

## Tables
1. columns: Reason | Action
   - rows seen: 1, sortable: Reason, selection: false, pagination: true (Viewing 1-1 of 1)
   - row actions: more

## Transitions
- Add Reason → `/settings/organisation-settings/reason-management/create`

## API calls observed
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&_ee&_et&tfd&ae&epn.percent_scrolled
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/dealer/crc-settings/reasons` → 200 ?page&pageSize
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
