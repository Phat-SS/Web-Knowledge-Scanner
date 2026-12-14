# WeCRM
- URL: `/settings/global-settings/service-plans/43`
- Scanned: 2026-12-10T10:30:53.911Z · status: **partial** · verified locators: 30/32
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/core/version/latest`, `/identity/users/%7Bid%7D/dealerships-v2`, `/vehicle/service-plans/%7Bn%7D`, `/notification-hub/notifications/unread-count`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Carry out 2 months/1,000 KM service as per handbook | checkbox |  |  | `page.getByLabel("Carry out 2 months/1,000 KM service as per handbook", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Edit | button |  |  | `page.getByRole("button", { name: "edit Edit", exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| Assign Vehicle | button | primary |  | `page.getByRole("button", { name: "Assign Vehicle", exact: true })` |
| Add Interval | button | primary |  | `page.getByRole("button", { name: "Add Interval", exact: true })` |
| Edit | button |  |  | `page.getByRole("button", { name: "edit Edit", exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| Add An Item | button |  |  | `page.getByRole("button", { name: "plus-circle Add An Item", exact: true })` |

## Dialog: Add Service Interval
Open with: `page.getByRole("button", { name: "Add Interval", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Month | text | required max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Service Interval\"))").locator(".ant-form-item:has(label[title=\"Month\"]) input:not([type=hidden])")` |
| Odometer | text | required max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Service Interval\"))").locator(".ant-form-item:has(label[title=\"Odometer\"]) input:not([type=hidden])")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Dialog: Edit 2 months / 1,000 KM Service Interval
Open with: `page.getByRole("button", { name: "edit Edit", exact: true }).nth(1) /* POSITIONAL: 2 matches */`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Month | text | required max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit 2 months / 1,000 KM Service Interval\"))").locator(".ant-form-item:has(label[title=\"Month\"]) input:not([type=hidden])")` |
| Odometer | text | required max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit 2 months / 1,000 KM Service Interval\"))").locator(".ant-form-item:has(label[title=\"Odometer\"]) input:not([type=hidden])")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Transitions
- Edit → `/settings/global-settings/service-plans/43/edit`

## API calls observed
- GET `/_packages/importmap.json` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/identity/sessions/current` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/core/version/latest` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/vehicle/service-plans/%7Bn%7D` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:add_an_item@card
- unverified_interactive:2
