# WeCRM
- URL: `/settings/global-settings/vehicles/model`
- Scanned: 2026-12-10T10:33:05.276Z · status: **partial** · verified locators: 28/28
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/commons/user-notifi-center`, `/notification-hub/notifications/unread-count`, `/vehicle/vehicle-makes`, `/identity/users/%7Bid%7D/dealerships-v2`, `/vehicle/vehicle-models/vehicle-make/%7Bn%7D`, `/vehicle/vehicle-years/vehicle-model/%7Bn%7D`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@main | select |  |  | `page.locator(".ant-select")` |
| Model Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Model Name\"]) input:not([type=hidden])")` |
| Model Alias | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Model Alias\"]) input:not([type=hidden])")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Model | button |  |  | `page.getByRole("button", { name: "Add Model", exact: true })` |
| Add Vehicle Model Year | button |  |  | `page.getByRole("button", { name: "Add Vehicle Model Year", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Begin Year | columnheader |  |  | `page.getByRole("columnheader", { name: "Begin Year" })` |
| End Year | columnheader |  |  | `page.getByRole("columnheader", { name: "End Year" })` |

## Tables
1. columns: Car Image | Begin Year | End Year | Warranty Period | Capped Price Service | Action | Action
   - rows seen: 2, sortable: Begin Year, End Year, selection: false, pagination: true (Viewing 1-1 of 1)
   - row actions: more

## Transitions
- Add Model → `/settings/global-settings/vehicles/model`
- Add Vehicle Model Year → `/settings/global-settings/vehicles/model-year`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/vehicle/vehicle-makes` → 200 ?page&pageSize
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/vehicle/vehicle-models/vehicle-make/%7Bn%7D` → 200
- GET `/vehicle/vehicle-years/vehicle-model/%7Bn%7D` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@main
