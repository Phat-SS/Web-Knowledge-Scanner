# WeCRM
- URL: `/reports/opt-out`
- Scanned: 2026-12-10T09:58:34.484Z · status: **partial** · verified locators: 28/30
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/common/opt-out-types`, `/core/entity-management/dealership`, `/core/common/opt-out-categories-by-tenant`, `/dealer/opt-out`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(4) /* POSITIONAL: 5 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(9) /* POSITIONAL: 10 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Upload | button | primary |  | `page.getByRole("button", { name: "upload Upload", exact: true })` |
| Add New | button | primary |  | `page.getByRole("button", { name: "plus-circle Add New", exact: true })` |
| Download | button | primary |  | `page.getByRole("button", { name: "file-pdf Download", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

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

## Transitions
- Upload → `/reports/opt-out/upload`
- Add New → `/reports/opt-out/add`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/common/opt-out-types` → 200
- GET `/core/entity-management/dealership` → 200
- GET `/core/common/opt-out-categories-by-tenant` → 200
- GET `/dealer/opt-out` → 200 ?page&pageSize&fe
- GET `/report/report-list` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:2
