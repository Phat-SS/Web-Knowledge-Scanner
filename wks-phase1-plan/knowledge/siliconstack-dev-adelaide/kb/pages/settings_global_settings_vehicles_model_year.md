# WeCRM
- URL: `/settings/global-settings/vehicles/model-year` (redirects to `/settings/global-settings/vehicles`)
- Scanned: 2026-12-10T10:34:00.022Z · status: **ok** · verified locators: 23/23
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/sms/unread-count`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/vehicle/vehicle-makes`, `/vehicle/vehicle-models/vehicle-make/%7Bn%7D`, `/vehicle/vehicle-years/vehicle-model/%7Bn%7D`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Model | button |  |  | `page.getByRole("button", { name: "Add Model", exact: true })` |
| Add Vehicle Model Year | button |  |  | `page.getByRole("button", { name: "Add Vehicle Model Year", exact: true })` |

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
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr
- GET `/core/version/latest` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/vehicle/vehicle-makes` → 200 ?page&pageSize
- GET `/vehicle/vehicle-models/vehicle-make/%7Bn%7D` → 200
- GET `/vehicle/vehicle-years/vehicle-model/%7Bn%7D` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
