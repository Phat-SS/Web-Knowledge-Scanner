# Add Service Plan
- URL: `/settings/global-settings/service-plans/create`
- Scanned: 2026-12-10T10:31:11.578Z · status: **partial** · verified locators: 28/33
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/core/version/latest`, `/vehicle/service-plans`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`
- Headings: Add Service Plan

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select")` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 7 matches */` |
| Name | text | required max=150 |  | `page.locator("input[name=\"name\"]")` |
| Description | textarea | max=255 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Service Plan\"))").locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| Increase Value | number | required |  | `page.locator("[aria-label=\"Increase Value\"]").nth(0) /* POSITIONAL: 2 matches */` |
| Decrease Value | number | required |  | `page.locator("[aria-label=\"Decrease Value\"]").nth(0) /* POSITIONAL: 2 matches */` |
| Months | number | required max=10 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Service Plan\"))").locator(".ant-form-item:has(label[title=\"Months\"]) input:not([type=hidden])")` |
| Increase Value | number | required |  | `page.locator("[aria-label=\"Increase Value\"]").nth(1) /* POSITIONAL: 2 matches */` |
| Decrease Value | number | required |  | `page.locator("[aria-label=\"Decrease Value\"]").nth(1) /* POSITIONAL: 2 matches */` |
| Odometer | number | required max=50 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Service Plan\"))").locator(".ant-form-item:has(label[title=\"Odometer\"]) input:not([type=hidden])")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add New | button | primary |  | `page.getByRole("button", { name: "Add New", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Assigned Vehicles | columnheader |  |  | `page.getByRole("columnheader", { name: "Assigned Vehicles" })` |

## Tables
1. columns: Name | Assigned Vehicles | Interval Settings | Created By | Updated By | Action | Action
   - rows seen: 20, sortable: Name, Assigned Vehicles, selection: false, pagination: true (Viewing 1-10 of 28)
   - row actions: more

## Transitions
- Add New → `/settings/global-settings/service-plans/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/version/latest` → 200
- GET `/vehicle/service-plans` → 200 ?page&pageSize
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@main
- unverified_interactive:5
