# WeCRM
- URL: `/call-centre/notifications/batches`
- Scanned: 2026-12-10T10:19:06.267Z · status: **partial** · verified locators: 21/21
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/user-preset`, `/marketing/crc/active-notifications/summary-all`, `/marketing/crc/summary/info`, `/marketing/crc/common/priorities`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search by Batch Name, Customer Name, VIN | text | max=150 |  | `page.getByPlaceholder("Search by Batch Name, Customer Name, VIN", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Batches | tab |  |  | `page.getByRole("tab", { name: "Batches", exact: true })` |
| Rep Status | tab |  |  | `page.getByRole("tab", { name: "Rep Status", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |

## Tables
1. columns: Name | Assigned Rep | Progress | Action
   - rows seen: 0, sortable: Name, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/user-preset` → 200 ?type
- GET `/marketing/crc/active-notifications/summary-all` → 200 ?source&sourceId
- GET `/marketing/crc/summary/info` → 200 ?source&sourceId
- GET `/marketing/crc/common/priorities` → 200
- PUT `/core/user-preset` → 200 body{type,preset}
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- tab_probe_failed:tab:rep_status@tab-nav
- opener_probe_failed:button:filters@main
