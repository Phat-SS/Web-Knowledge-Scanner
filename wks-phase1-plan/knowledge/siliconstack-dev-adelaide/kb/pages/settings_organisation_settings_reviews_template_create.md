# Create New Template
- URL: `/settings/organisation-settings/reviews-template/create`
- Scanned: 2026-12-10T10:38:42.586Z · status: **partial** · verified locators: 32/33
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/version/latest`, `/notification-hub/notifications/unread-count`, `/reviews/review-templates`, `/notification-hub/notifications/ws-ticket`
- Headings: Create New Template

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select")` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 5 matches */` |
| Title | text | required max=150 |  | `page.locator("input[name=\"title\"]")` |
| Response | textarea | max=255 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Create New Template\"))").locator(".ant-form-item:has(label[title=\"Response\"]) textarea")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Create New | button | primary |  | `page.getByRole("button", { name: "Create New", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Create | button | primary |  | `page.getByRole("button", { name: "Create", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Title | columnheader |  |  | `page.getByRole("columnheader", { name: "Title" })` |
| Updated By | columnheader |  |  | `page.getByRole("columnheader", { name: "Updated By" })` |
| Last Updated | columnheader |  |  | `page.getByRole("columnheader", { name: "Last Updated" })` |

## Tables
1. columns: Title | Response | Updated By | Last Updated | Action
   - rows seen: 10, sortable: Title, Updated By, Last Updated, selection: false, pagination: true (Viewing 1-10 of 63)
   - row actions: more

## Dialog: Create New Template
Open with: `page.getByRole("button", { name: "Create New", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Title | text | required max=150 |  | `page.locator("input[name=\"title\"]")` |
| Response | textarea | max=255 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Create New Template\"))").locator(".ant-form-item:has(label[title=\"Response\"]) textarea")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Create | button | primary |  | `page.getByRole("button", { name: "Create", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/reviews/review-templates` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@main
- unverified_interactive:1
