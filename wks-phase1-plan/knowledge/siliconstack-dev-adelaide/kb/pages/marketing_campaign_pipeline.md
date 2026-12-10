# Total
- URL: `/marketing/campaign-pipeline`
- Scanned: 2026-12-10T09:50:12.176Z · status: **partial** · verified locators: 26/30
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/marketing/common/cg-mediums`, `/core/entity-management/site`, `/marketing/common/campaign-blackouts`, `/core/entity-management/dealership`, `/identity/common/users`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`, `/marketing/campaign-pipelines`
- Headings: Total · Draft · Review · Approval · Preflight Check · Launching · Launched

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(4) /* POSITIONAL: 5 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(11) /* POSITIONAL: 12 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Download | button | primary |  | `page.getByRole("button", { name: "Download", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Requested Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Requested Date" })` |
| Launch Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Launch Date" })` |
| Campaign Admin | columnheader |  |  | `page.getByRole("columnheader", { name: "Campaign Admin" })` |
| Campaign Manager | columnheader |  |  | `page.getByRole("columnheader", { name: "Campaign Manager" })` |
| Time Changed | columnheader |  |  | `page.getByRole("columnheader", { name: "Time Changed" })` |
| Campaign Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Campaign Name" })` |
| Organisation | columnheader |  |  | `page.getByRole("columnheader", { name: "Organisation" })` |

## Tables
1. columns: Campaign Name | Organisation | Medium | Requested Date | Launch Date | Campaign Admin | Campaign Manager | Time Changed | Campaign Name | Organisation | Medium
   - rows seen: 20, sortable: Campaign Name, Organisation, Requested Date, Launch Date, Campaign Admin, Campaign Manager, Time Changed, Campaign Name, Organisation, selection: false, pagination: true (Viewing 1-10 of 7570)
   - row actions: mail, message, phone

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/cg-mediums` → 200
- GET `/core/entity-management/site` → 200
- GET `/marketing/common/campaign-blackouts` → 200
- GET `/core/entity-management/dealership` → 200
- GET `/identity/common/users` → 200 ?fe
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/campaign-pipelines` → 200 ?page&pageSize

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:4
