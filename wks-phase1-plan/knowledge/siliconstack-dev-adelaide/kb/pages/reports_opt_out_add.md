# Add An Opt Out
- URL: `/reports/opt-out/add`
- Scanned: 2026-12-10T10:23:10.699Z · status: **partial** · verified locators: 52/58
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/dealer/opt-out`, `/report/report-list`, `/core/common/opt-out-types`, `/core/entity-management/dealership`, `/core/common/opt-out-categories-by-tenant`, `/notification-hub/notifications/ws-ticket`
- Headings: Add An Opt Out

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(4) /* POSITIONAL: 8 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(9) /* POSITIONAL: 20 matches */` |
| search option | select |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-select.opt-out-modal__search-option")` |
| Search customer | text | max=150 |  | `page.getByPlaceholder("Search customer", { exact: true })` |
| DMS ID | text | disabled max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"DMS ID\"]) input:not([type=hidden])")` |
| First Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"First Name\"]) input:not([type=hidden])")` |
| Last Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"Last Name\"]) input:not([type=hidden])")` |
| Phone | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"Phone\"]) input:not([type=hidden])")` |
| SMS | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"SMS\"]) input:not([type=hidden])")` |
| Email | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"Email\"]) input:not([type=hidden])")` |
| combobox:div@dialog:Add_An_Opt_Out | select | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| combobox:div@dialog:Add_An_Opt_Out#2 | select | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Upload | button | primary |  | `page.getByRole("button", { name: "upload Upload", exact: true })` |
| Add New | button | primary |  | `page.getByRole("button", { name: "plus-circle Add New", exact: true })` |
| Download | button | primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Clear | button |  |  | `page.getByRole("button", { name: "Clear", exact: true })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Medium | columnheader |  |  | `page.getByRole("columnheader", { name: "Medium" })` |
| Category | columnheader |  |  | `page.getByRole("columnheader", { name: "Category" })` |
| Contact | columnheader |  |  | `page.getByRole("columnheader", { name: "Contact" })` |
| Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Date" })` |
| DMS ID | columnheader |  |  | `page.getByRole("columnheader", { name: "DMS ID" })` |
| source | columnheader |  |  | `page.getByRole("columnheader", { name: "source" })` |

## Tables
1. columns: Name | Medium | Category | Contact | Date | DMS ID | source | Action
   - rows seen: 20, sortable: Name, Medium, Category, Contact, Date, DMS ID, source, selection: false, pagination: true (Viewing 1-10 of 152)
   - row actions: mail, more

## Dialog: Add An Opt Out
Open with: `page.getByRole("button", { name: "plus-circle Add New", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| search option | select |  |  options(3): DMS ID, VIN, Customer Name | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-select.opt-out-modal__search-option")` |
| Search customer | text | max=150 |  | `page.getByPlaceholder("Search customer", { exact: true })` |
| DMS ID | text | disabled max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"DMS ID\"]) input:not([type=hidden])")` |
| First Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"First Name\"]) input:not([type=hidden])")` |
| Last Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"Last Name\"]) input:not([type=hidden])")` |
| Phone | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"Phone\"]) input:not([type=hidden])")` |
| SMS | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"SMS\"]) input:not([type=hidden])")` |
| Email | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-form-item:has(label[title=\"Email\"]) input:not([type=hidden])")` |
| combobox:div@dialog:Add_An_Opt_Out | select | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-select").nth(1) /* POSITIONAL: 3 matches */` |
| combobox:div@dialog:Add_An_Opt_Out#2 | select | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add An Opt Out\"))").locator(".ant-select").nth(2) /* POSITIONAL: 3 matches */` |
| Clear | button |  |  | `page.getByRole("button", { name: "Clear", exact: true })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Transitions
- Upload → `/reports/opt-out/upload`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/dealer/opt-out` → 200 ?page&pageSize&fe
- GET `/report/report-list` → 200
- GET `/core/common/opt-out-types` → 200
- GET `/core/entity-management/dealership` → 200
- GET `/core/common/opt-out-categories-by-tenant` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@main
- select_probe_failed:combobox:search_option@dialog:Add_An_Opt_Out
- select_probe_failed:combobox:div@dialog:Add_An_Opt_Out
- select_probe_failed:combobox:div@dialog:Add_An_Opt_Out#2
- select_probe_failed:combobox:div@dialog:Add_An_Opt_Out
- select_probe_failed:combobox:div@dialog:Add_An_Opt_Out#2
- opener_no_overlay:button:filters@main
- unverified_interactive:4
