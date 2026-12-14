# WeCRM
- URL: `/reports/vehicle-ownership-management`
- Scanned: 2026-12-10T10:00:39.804Z · status: **partial** · verified locators: 26/26
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/dealer/vehicles/tracking-status-vehicle`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Download | button | disabled primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Customer Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Customer Name" })` |
| Update Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Update Date" })` |
| DMS ID | columnheader |  |  | `page.getByRole("columnheader", { name: "DMS ID" })` |
| VIN | columnheader |  |  | `page.getByRole("columnheader", { name: "VIN" })` |
| Old Vehicle Status | columnheader |  |  | `page.getByRole("columnheader", { name: "Old Vehicle Status" })` |
| New Vehicle Status | columnheader |  |  | `page.getByRole("columnheader", { name: "New Vehicle Status" })` |
| Updated By | columnheader |  |  | `page.getByRole("columnheader", { name: "Updated By" })` |

## Tables
1. columns: Customer Name | Update Date | DMS ID | VIN | Old Vehicle Status | New Vehicle Status | Updated By | Action
   - rows seen: 0, sortable: Customer Name, Update Date, DMS ID, VIN, Old Vehicle Status, New Vehicle Status, Updated By, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/dealer/vehicles/tracking-status-vehicle` → 200 ?page&pageSize&fe
- GET `/report/report-list` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:filters@main
