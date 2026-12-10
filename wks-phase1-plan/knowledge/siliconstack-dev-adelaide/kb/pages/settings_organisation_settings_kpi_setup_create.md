# Plan details
- URL: `/settings/organisation-settings/kpi-setup/create`
- Scanned: 2026-12-10T10:35:35.700Z · status: **partial** · verified locators: 26/30
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/lms/kpi-metrics`, `/lms/kpi-plans/period-availability`, `/notification-hub/notifications/ws-ticket`
- Headings: Plan details · Targets by sales owner0 sales owners · 3 stages · December 2026

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Plan name | text | required max=255 |  | `page.getByPlaceholder("e.g. Q4 2026 · Sài Gòn new vehicles", { exact: true })` |
| Period type | radio |  |  | **NO UNIQUE LOCATOR** |
| Period type | radio |  |  | **NO UNIQUE LOCATOR** |
| Period type | radio |  |  | **NO UNIQUE LOCATOR** |
| combobox:div@card:Plan_details | select |  |  | **NO UNIQUE LOCATOR** |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save Draft | button |  |  | `page.getByRole("button", { name: "Save Draft", exact: true })` |
| Publish | button | primary |  | `page.getByRole("button", { name: "check Publish", exact: true })` |
| Add Sales Owners | button |  |  | `page.getByRole("button", { name: "Add Sales Owners" })` |

## Dialog: Add sales owners
Open with: `page.getByRole("button", { name: "Add Sales Owners" })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Search by name or email | text | max=150 |  | `page.getByPlaceholder("Search by name or email", { exact: true })` |
| Select All | button | disabled |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add sales owners\"))").getByRole("button", { name: "Select All" })` |
| Cancel | button |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add sales owners\"))").getByRole("button", { name: "Cancel" })` |
| Add | button | disabled primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## API calls observed
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&_ee&_et&tfd&ae&epn.percent_scrolled
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/lms/kpi-metrics` → 200
- GET `/lms/kpi-plans/period-availability` → 200 ?periodType&periodYear
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_unlocatable:combobox:div@card:Plan_details
- unverified_interactive:4
