# Upload
- URL: `/settings/global-settings/global-assets/upload`
- Scanned: 2026-12-10T10:28:48.096Z · status: **partial** · verified locators: 26/33
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/common/variables`, `/marketing/assets/types`, `/marketing/assets`, `/core/common/grouping`, `/notification-hub/notifications/ws-ticket`
- Headings: Upload

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search by file name or author | text | max=150 |  | `page.getByPlaceholder("Search by file name or author", { exact: true })` |
| combobox:div@main | multiselect |  |  | `page.locator(".ant-select").nth(0) /* POSITIONAL: 5 matches */` |
| combobox:div@main#2 | select |  |  options(4): Sort by: Newest to Oldest, Sort by: Oldest to Newest, Sort by: A-Z, Sort by: Z-A | `page.locator(".ant-select").nth(1) /* POSITIONAL: 5 matches */` |
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| combobox:div@main#3 | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(2) /* POSITIONAL: 5 matches */` |
| generic:div@dialog:Upload | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Upload\"))").locator(".ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| button:span@dialog:Upload | upload |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Upload\"))").locator(".ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| Name | text | required max=150 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Upload\"))").locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Variable | select | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Upload\"))").locator(".ant-form-item:has(label[title=\"Variable\"]) .ant-select")` |
| Description | textarea | max=255 |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Upload\"))").locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| combobox:div@dialog:Upload | multiselect |  |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Upload\"))").locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Upload | button | primary |  | `page.getByRole("button", { name: "Upload", exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Select A File | button | primary |  | `page.getByRole("button", { name: "Select A File", exact: true })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Upload | button | disabled primary |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Upload\"))").locator("button:has(:text-is(\"Upload\"))")` |

## Transitions
- Upload → `/settings/global-settings/global-assets/upload`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/variables` → 200
- GET `/marketing/assets/types` → 200
- GET `/marketing/assets` → 200 ?count&page&pageSize&sort&fe
- GET `/core/common/grouping` → 200 ?fe
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:div@main
- select_probe_failed:combobox:variable@dialog:Upload
- select_probe_failed:combobox:div@dialog:Upload
- unverified_interactive:7
