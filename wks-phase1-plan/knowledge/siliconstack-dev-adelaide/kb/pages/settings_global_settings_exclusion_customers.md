# WeCRM
- URL: `/settings/global-settings/exclusion-customers`
- Scanned: 2026-12-10T10:04:04.040Z · status: **partial** · verified locators: 38/42
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/tenants/get-template`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search by Dealership Name, Customer Name | text | max=150 |  | `page.getByPlaceholder("Search by Dealership Name, Customer Name", { exact: true })` |
| checkbox:input@table-head | checkbox | disabled |  | `page.locator("input:not([type=hidden])").nth(2) /* POSITIONAL: 15 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Upload | button |  |  | `page.getByRole("button", { name: "upload Upload", exact: true })` |
| Add Manually | button |  |  | `page.getByRole("button", { name: "plus-circle Add Manually", exact: true })` |
| Download | button | disabled primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Dealership Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Dealership Name" })` |
| Customer Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Customer Name" })` |
| DMS ID | columnheader |  |  | `page.getByRole("columnheader", { name: "DMS ID" })` |
| Email | columnheader |  |  | `page.getByRole("columnheader", { name: "Email" })` |

## Tables
1. columns: Dealership Name | Customer Name | DMS ID | Phone | Email
   - rows seen: 0, sortable: Dealership Name, Customer Name, DMS ID, Email, selection: true, pagination: false
   - row actions: none

## Dialog: Upload CSV File
Open with: `page.getByRole("button", { name: "upload Upload", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| generic:div@dialog:Upload_CSV_File | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Upload CSV File\"))").locator(".ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| button:span@dialog:Upload_CSV_File | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Upload CSV File\"))").locator(".ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Upload | button | disabled primary |  | `page.getByRole("button", { name: "Upload", exact: true })` |

## Dialog: Add Manually
Open with: `page.getByRole("button", { name: "plus-circle Add Manually", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.getByRole("button", { name: "Close" })` |
| combobox:div@dialog:Add_Manually | select |  |  options(2): DMS ID, Customer Name | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Manually\"))").locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| Search customer | select | max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Manually\"))").locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Search customer\"))")` |
| Dealership Name | text | disabled max=150 |  | `page.locator("input[name=\"dealershipName\"]")` |
| DMS ID | text | disabled max=150 |  | `page.locator("input[name=\"dmsId\"]")` |
| First Name | text | disabled max=150 |  | `page.locator("input[name=\"firstName\"]")` |
| Last Name | text | disabled max=150 |  | `page.locator("input[name=\"lastName\"]")` |
| Phone | text | disabled max=16 |  | `page.locator("input[name=\"phone\"]")` |
| Email | text | disabled max=150 |  | `page.locator("input[name=\"email\"]")` |
| Clear | button |  |  | `page.getByRole("button", { name: "Clear", exact: true })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | disabled primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/tenants/get-template` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/tenants/customer` → 200 ?page&pageSize

## Warnings
- select_probe_failed:combobox:search_customer@dialog:Add_Manually
- unverified_interactive:1
