# Add Redemption
- URL: `/settings/organisation-settings/loyalty-settings/redemptions/create`
- Scanned: 2026-12-10T10:36:59.742Z · status: **ok** · verified locators: 37/41
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/dealer/loyalty/tiers`, `/dealer/loyalty/benefits`, `/dealer/loyalty`, `/dealer/loyalty/awards`, `/dealer/loyalty/redemptions`, `/dealer/loyalty/events`, `/notification-hub/notifications/ws-ticket`
- Headings: Add Redemption

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch")` |
| Redemption Name | text | required max=150 |  | `page.locator("input[name=\"name\"]").nth(0) /* POSITIONAL: 2 matches */` |
| Point | text | required max=150 |  | `page.locator("input[name=\"link\"]")` |
| Description | text | max=150 |  | `page.locator("input[name=\"name\"]").nth(1) /* POSITIONAL: 2 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Tier | button | primary |  | `page.getByRole("button", { name: "Add Tier", exact: true })` |
| Add Award | button | primary |  | `page.getByRole("button", { name: "Add Award", exact: true })` |
| Add Redemption | button | primary |  | `page.getByRole("button", { name: "Add Redemption", exact: true })` |
| Add Benifit | button | primary |  | `page.getByRole("button", { name: "Add Benifit", exact: true })` |
| Add Event | button | primary |  | `page.getByRole("button", { name: "Add Event", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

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

## Dialog: Add Redemption
Open with: `page.getByRole("button", { name: "Add Redemption", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Redemption Name | text | required max=150 |  | `page.locator("input[name=\"name\"]").nth(0) /* POSITIONAL: 2 matches */` |
| Point | text | required max=150 |  | `page.locator("input[name=\"link\"]")` |
| Description | text | max=150 |  | `page.locator("input[name=\"name\"]").nth(1) /* POSITIONAL: 2 matches */` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## Transitions
- Add Tier → `/settings/organisation-settings/loyalty-settings/tiers/create`
- Add Award → `/settings/organisation-settings/loyalty-settings/awards/create`
- Add Benifit → `/settings/organisation-settings/loyalty-settings/benefits/create`
- Add Event → `/settings/organisation-settings/loyalty-settings/events/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/dealer/loyalty/tiers` → 200
- GET `/dealer/loyalty/benefits` → 200
- GET `/dealer/loyalty` → 200
- GET `/dealer/loyalty/awards` → 200
- GET `/dealer/loyalty/redemptions` → 200
- GET `/dealer/loyalty/events` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:2
