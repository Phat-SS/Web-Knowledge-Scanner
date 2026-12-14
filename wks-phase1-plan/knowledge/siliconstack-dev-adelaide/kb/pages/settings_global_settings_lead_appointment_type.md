# WeCRM
- URL: `/settings/global-settings/lead-appointment-type`
- Scanned: 2026-12-10T10:05:12.941Z · status: **ok** · verified locators: 19/22
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/lms/appointment-type`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@main | select |  |  options(3): All, Active, Inactive | `page.locator(".ant-select").nth(0) /* POSITIONAL: 2 matches */` |
| combobox:div@main#2 | select |  |  options(3): All, Active, Inactive | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 4 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Lead Appointment Event Type | button | primary |  | `page.getByRole("button", { name: "Add Lead Appointment Event Type", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Description | columnheader |  |  | `page.getByRole("columnheader", { name: "Description" })` |

## Tables
1. columns: Name | Description | Action
   - rows seen: 10, sortable: Name, Description, selection: false, pagination: true (Viewing 1-10 of 22)
   - row actions: more

## Transitions
- Add Lead Appointment Event Type → `/settings/global-settings/lead-appointment-type/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/lms/appointment-type` → 200 ?page&pageSize
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- POST `/identity/activity` → 200

## Warnings
- unverified_interactive:3
