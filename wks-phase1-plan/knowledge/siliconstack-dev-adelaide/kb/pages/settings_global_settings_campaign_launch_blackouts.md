# WeCRM
- URL: `/settings/global-settings/campaign-launch-blackouts`
- Scanned: 2026-12-10T10:02:56.682Z · status: **ok** · verified locators: 25/26
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/campaign-blackouts`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select")` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 4 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Campaign Launch Blackout | button | primary |  | `page.getByRole("button", { name: "Add Campaign Launch Blackout", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Name" })` |
| Begin Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Begin Date" })` |
| End Date | columnheader |  |  | `page.getByRole("columnheader", { name: "End Date" })` |
| Period | columnheader |  |  | `page.getByRole("columnheader", { name: "Period" })` |
| Campaign | columnheader |  |  | `page.getByRole("columnheader", { name: "Campaign" })` |
| Automation | columnheader |  |  | `page.getByRole("columnheader", { name: "Automation" })` |

## Tables
1. columns: Name | Begin Date | End Date | Period | Campaign | Automation | Action
   - rows seen: 10, sortable: Name, Begin Date, End Date, Period, Campaign, Automation, selection: false, pagination: true (Viewing 1-10 of 31)
   - row actions: check, check, more

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/campaign-blackouts` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:1
