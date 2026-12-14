# WeCRM
- URL: `/settings/global-settings/task-permissions`
- Scanned: 2026-12-10T10:07:40.716Z · status: **ok** · verified locators: 25/30
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/dealer/appearance-setting`, `/notification-hub/notifications/unread-count`, `/task-management/common/task-types`, `/identity/users/%7Bid%7D/dealerships-v2`, `/task-management/task-permissions/task-types/OSB/subscribers`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search subscriber | text | max=150 |  | `page.getByPlaceholder("Search subscriber", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select")` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(13) /* POSITIONAL: 14 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Subscriber | button | primary |  | `page.getByRole("button", { name: "Add Subscriber" })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Subscriber | columnheader |  |  | `page.getByRole("columnheader", { name: "Subscriber" })` |

## Tables
1. columns: Subscriber | Access Online Service Booking19/20
   - rows seen: 20, sortable: Subscriber, selection: false, pagination: true (Viewing 1-10 of 20)
   - row actions: delete, delete

## Dialog: Add subscribers · Online Service Booking
Open with: `page.getByRole("button", { name: "Add Subscriber" })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| checkbox:input@dialog:Add_subscribers_Online_Service_Booking | checkbox |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add subscribers · Online Service Booking\"))").locator("input:not([type=hidden])").nth(0) /* POSITIONAL: 4 matches */` |
| Search here | text |  |  | `page.getByPlaceholder("Search here", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| right | button | disabled primary |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add subscribers · Online Service Booking\"))").getByRole("button", { name: "right" })` |
| left | button | disabled primary |  | `page.getByRole("button", { name: "left" })` |
| checkbox:input@dialog:Add_subscribers_Online_Service_Booking#2 | checkbox |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add subscribers · Online Service Booking\"))").locator("input:not([type=hidden])").nth(2) /* POSITIONAL: 4 matches */` |
| Search here | text |  |  | `page.getByPlaceholder("Search here", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Apply Selection | button | disabled primary |  | `page.getByRole("button", { name: "Apply Selection" })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/task-management/common/task-types` → 200 ?isGlobal
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/task-management/task-permissions/task-types/OSB/subscribers` → 200 ?page&pageSize&sort
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:1
