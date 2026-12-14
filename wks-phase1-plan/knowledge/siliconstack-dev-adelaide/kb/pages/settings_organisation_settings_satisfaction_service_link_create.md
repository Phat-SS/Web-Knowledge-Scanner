# Add Branding
- URL: `/settings/organisation-settings/satisfaction-service-link/create`
- Scanned: 2026-12-10T10:39:05.483Z · status: **partial** · verified locators: 27/32
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/dealer/common/dealerships`, `/dealer/sss-configuration`, `/vehicle/common/vehicle-make-unused-sss/%7Bn%7D`, `/notification-hub/notifications/ws-ticket`
- Headings: Add Branding

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(0) /* POSITIONAL: 3 matches */` |
| Name | text | required max=150 |  | `page.locator("input[name=\"name\"]")` |
| Google Review Link | text | required max=150 |  | `page.locator("input[name=\"link\"]")` |
| Logo | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Branding\"))").locator(".ant-form-item:has(label[title=\"Logo\"]) .ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| Logo | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Branding\"))").locator(".ant-form-item:has(label[title=\"Logo\"]) .ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| Banner | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Branding\"))").locator(".ant-form-item:has(label[title=\"Banner\"]) .ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| Banner | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Branding\"))").locator(".ant-form-item:has(label[title=\"Banner\"]) .ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| Make | multiselect |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Branding\"))").locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Make\"))")` |
| Dealership | select |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Branding\"))").locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Dealership\"))")` |
| Description | textarea | max=1000 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Branding\"))").locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Branding | button | primary |  | `page.getByRole("button", { name: "Add Branding", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |

## Tables
1. columns: Name | Google Review Link | Logo | Banner | Make | Dealership | Description | Action
   - rows seen: 1, sortable: Name, selection: false, pagination: true (Viewing 1-1 of 1)
   - row actions: more

## Transitions
- Add Branding → `/settings/organisation-settings/satisfaction-service-link/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/dealer/common/dealerships` → 200
- GET `/dealer/sss-configuration` → 200 ?page&pageSize
- GET `/vehicle/common/vehicle-make-unused-sss/%7Bn%7D` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@main
- select_probe_failed:combobox:make@dialog:Add_Branding
- select_probe_failed:combobox:dealership@dialog:Add_Branding
- unverified_interactive:5
