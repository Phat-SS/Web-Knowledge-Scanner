# WeCRM
- URL: `/settings/organisation-settings/cc-alert-email-configuration`
- Scanned: 2026-12-10T10:09:32.832Z · status: **ok** · verified locators: 22/22
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/self/operations`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/templates/internal/email-recipients`, `/core/version/latest`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Template Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Template Name" })` |
| Status | columnheader |  |  | `page.getByRole("columnheader", { name: "Status" })` |
| To Email Setting | columnheader |  |  | `page.getByRole("columnheader", { name: "To Email Setting" })` |
| CC Email Setting | columnheader |  |  | `page.getByRole("columnheader", { name: "CC Email Setting" })` |

## Tables
1. columns: Template Name | Status | To Email Setting | CC Email Setting | Action
   - rows seen: 7, sortable: Template Name, Status, To Email Setting, CC Email Setting, selection: false, pagination: true (Viewing 1-7 of 7)
   - row actions: more

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/templates/internal/email-recipients` → 200 ?page&pageSize
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
