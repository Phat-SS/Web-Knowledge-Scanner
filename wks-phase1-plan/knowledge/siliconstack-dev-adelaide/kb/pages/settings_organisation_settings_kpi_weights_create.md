# Validity
- URL: `/settings/organisation-settings/kpi-weights/create`
- Scanned: 2026-12-10T10:35:41.003Z · status: **ok** · verified locators: 19/33
- Wait for: `.ant-spin-spinning` detached and GET `/lms/common/dealer-sales-owners`, `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/lms/kpi-metrics`, `/notification-hub/notifications/ws-ticket`
- Headings: Validity

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Set name | text | required max=255 |  | `page.getByPlaceholder("e.g. FY2027 standard", { exact: true })` |
| Validity unit | radio |  |  | **NO UNIQUE LOCATOR** |
| Validity unit | radio |  |  | **NO UNIQUE LOCATOR** |
| Validity unit | radio |  |  | **NO UNIQUE LOCATOR** |
| Effective from | text | required |  | **NO UNIQUE LOCATOR** |
| Effective to | text | required |  | **NO UNIQUE LOCATOR** |
| Increase Value | number |  |  | `page.locator("[aria-label=\"Increase Value\"]").nth(0) /* POSITIONAL: 3 matches */` |
| Decrease Value | number |  |  | `page.locator("[aria-label=\"Decrease Value\"]").nth(0) /* POSITIONAL: 3 matches */` |
| 0 | number |  |  | **NO UNIQUE LOCATOR** |
| Increase Value | number |  |  | `page.locator("[aria-label=\"Increase Value\"]").nth(1) /* POSITIONAL: 3 matches */` |
| Decrease Value | number |  |  | `page.locator("[aria-label=\"Decrease Value\"]").nth(1) /* POSITIONAL: 3 matches */` |
| 0 | number |  |  | **NO UNIQUE LOCATOR** |
| Increase Value | number |  |  | `page.locator("[aria-label=\"Increase Value\"]").nth(2) /* POSITIONAL: 3 matches */` |
| Decrease Value | number |  |  | `page.locator("[aria-label=\"Decrease Value\"]").nth(2) /* POSITIONAL: 3 matches */` |
| 0 | number |  |  | **NO UNIQUE LOCATOR** |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | disabled primary |  | `page.getByRole("button", { name: "check Save", exact: true })` |

## API calls observed
- GET `/lms/common/dealer-sales-owners` → 200
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/lms/kpi-metrics` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:14
