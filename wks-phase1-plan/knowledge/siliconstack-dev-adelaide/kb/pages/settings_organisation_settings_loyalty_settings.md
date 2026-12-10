# WeCRM
- URL: `/settings/organisation-settings/loyalty-settings`
- Scanned: 2026-12-10T10:12:08.220Z · status: **ok** · verified locators: 29/29
- Wait for: `.ant-spin-spinning` detached and GET `/notification-hub/notifications/ws-ticket`, `/notification-hub/notifications/unread-count`, `/dealer/sms/unread-count`, `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/notification-hub/commons/user-notifi-center`, `/identity/users/%7Bid%7D/dealerships-v2`, `/dealer/loyalty/events`, `/dealer/loyalty`, `/dealer/loyalty/redemptions`, `/dealer/loyalty/tiers`, `/dealer/loyalty/awards`, `/dealer/loyalty/benefits`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Tier | button | primary |  | `page.getByRole("button", { name: "Add Tier", exact: true })` |
| Add Award | button | primary |  | `page.getByRole("button", { name: "Add Award", exact: true })` |
| Add Redemption | button | primary |  | `page.getByRole("button", { name: "Add Redemption", exact: true })` |
| Add Benifit | button | primary |  | `page.getByRole("button", { name: "Add Benifit", exact: true })` |
| Add Event | button | primary |  | `page.getByRole("button", { name: "Add Event", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Point Threshold | columnheader |  |  | `page.getByRole("columnheader", { name: "Point Threshold" })` |
| Tier Ranking | columnheader |  |  | `page.getByRole("columnheader", { name: "Tier Ranking" })` |

## Tables
1. columns: Name | Point Threshold | Tier Ranking | Action | Action
   - rows seen: 0, sortable: Point Threshold, Tier Ranking, selection: false, pagination: false
   - row actions: none
2. columns: Award Name | Description | Point | Action | Action
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none
3. columns: Redemption Name | Description | Point | Action | Action
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none
4. columns: Name | Description | Tier | Action | Action
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none
5. columns: Name | Start Date | End Date | Points Multiplier | Action | Action
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none

## Transitions
- Add Tier → `/settings/organisation-settings/loyalty-settings/tiers/create`
- Add Award → `/settings/organisation-settings/loyalty-settings/awards/create`
- Add Redemption → `/settings/organisation-settings/loyalty-settings/redemptions/create`
- Add Benifit → `/settings/organisation-settings/loyalty-settings/benefits/create`
- Add Event → `/settings/organisation-settings/loyalty-settings/events/create`

## API calls observed
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/dealer/loyalty/events` → 200
- GET `/dealer/loyalty` → 200
- GET `/dealer/loyalty/redemptions` → 200
- GET `/dealer/loyalty/tiers` → 200
- GET `/dealer/loyalty/awards` → 200
- GET `/dealer/loyalty/benefits` → 200
