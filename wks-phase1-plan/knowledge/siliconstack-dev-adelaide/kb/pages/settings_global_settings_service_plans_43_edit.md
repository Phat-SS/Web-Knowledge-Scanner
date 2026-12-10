# Edit Service Plan
- URL: `/settings/global-settings/service-plans/43/edit`
- Scanned: 2026-12-10T10:40:49.199Z · status: **partial** · verified locators: 44/46
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/vehicle/service-plans/%7Bn%7D`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`
- Headings: Edit Service Plan

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Carry out 2 months/1,000 KM service as per handbook | checkbox |  |  | `page.getByLabel("Carry out 2 months/1,000 KM service as per handbook", { exact: true })` |
| Name | text | required max=150 |  | `page.locator("input[name=\"name\"]")` |
| Description | textarea | max=255 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit Service Plan\"))").locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| Months | number | required disabled max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit Service Plan\"))").locator(".ant-form-item:has(label[title=\"Months\"]) input:not([type=hidden])")` |
| Odometer | number | required disabled max=50 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit Service Plan\"))").locator(".ant-form-item:has(label[title=\"Odometer\"]) input:not([type=hidden])")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Edit | button |  |  | `page.getByRole("button", { name: "edit Edit", exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| Assign Vehicle | button | primary |  | `page.getByRole("button", { name: "Assign Vehicle", exact: true })` |
| Add Interval | button | primary |  | `page.getByRole("button", { name: "Add Interval", exact: true })` |
| Edit | button |  |  | `page.getByRole("button", { name: "edit Edit", exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| Add An Item | button |  |  | `page.getByRole("button", { name: "plus-circle Add An Item", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Dialog: Edit Service Plan
Open with: `page.getByRole("button", { name: "edit Edit", exact: true }).nth(0) /* POSITIONAL: 2 matches */`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Name | text | required max=150 |  | `page.locator("input[name=\"name\"]")` |
| Description | textarea | max=255 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit Service Plan\"))").locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| Months | number | required disabled max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit Service Plan\"))").locator(".ant-form-item:has(label[title=\"Months\"]) input:not([type=hidden])")` |
| Odometer | number | required disabled max=50 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit Service Plan\"))").locator(".ant-form-item:has(label[title=\"Odometer\"]) input:not([type=hidden])")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Dialog: Add Service Interval
Open with: `page.getByRole("button", { name: "Add Interval", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Month | text | required max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Service Interval\"))").locator(".ant-form-item:has(label[title=\"Month\"]) input:not([type=hidden])")` |
| Odometer | text | required max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Service Interval\"))").locator(".ant-form-item:has(label[title=\"Odometer\"]) input:not([type=hidden])")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "loading Save", exact: true })` |

## Dialog: Edit 2 months / 1,000 KM Service Interval
Open with: `page.getByRole("button", { name: "edit Edit", exact: true }).nth(1) /* POSITIONAL: 2 matches */`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Month | text | required max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit 2 months / 1,000 KM Service Interval\"))").locator(".ant-form-item:has(label[title=\"Month\"]) input:not([type=hidden])")` |
| Odometer | text | required max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Edit 2 months / 1,000 KM Service Interval\"))").locator(".ant-form-item:has(label[title=\"Odometer\"]) input:not([type=hidden])")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "loading Save", exact: true })` |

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
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/vehicle/service-plans/%7Bn%7D` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:add_an_item@card
- unverified_interactive:2
