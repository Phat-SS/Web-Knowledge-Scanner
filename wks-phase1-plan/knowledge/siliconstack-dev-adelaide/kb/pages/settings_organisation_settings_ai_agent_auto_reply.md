# Dealership AI Agent Setting
- URL: `/settings/organisation-settings/ai-agent-auto-reply`
- Scanned: 2026-12-10T10:09:18.859Z · status: **ok** · verified locators: 26/28
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/notification-hub/notifications/ws-ticket`
- Headings: Dealership AI Agent Setting · AI Agent Auto Reply Set Up · Booking · Privacy & Vehicle Status · Complaints · Appraisal · General · Quotation · Parts · Unknown · Confidence Score Setting

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch").nth(0) /* POSITIONAL: 9 matches */` |
| Toggle auto reply for Booking | switch |  |  | `page.locator("[aria-label=\"Toggle auto reply for Booking\"]")` |
| Toggle auto reply for Privacy & Vehicle Status | switch |  |  | `page.locator("[aria-label=\"Toggle auto reply for Privacy & Vehicle Status\"]")` |
| Toggle auto reply for Complaints | switch |  |  | `page.locator("[aria-label=\"Toggle auto reply for Complaints\"]")` |
| Toggle auto reply for Appraisal | switch |  |  | `page.locator("[aria-label=\"Toggle auto reply for Appraisal\"]")` |
| Toggle auto reply for General | switch |  |  | `page.locator("[aria-label=\"Toggle auto reply for General\"]")` |
| Toggle auto reply for Quotation | switch |  |  | `page.locator("[aria-label=\"Toggle auto reply for Quotation\"]")` |
| Toggle auto reply for Parts | switch |  |  | `page.locator("[aria-label=\"Toggle auto reply for Parts\"]")` |
| Toggle auto reply for Unknown | switch |  |  | `page.locator("[aria-label=\"Toggle auto reply for Unknown\"]")` |
| Increase Value | number |  |  | `page.locator("[aria-label=\"Increase Value\"]")` |
| Decrease Value | number |  |  | `page.locator("[aria-label=\"Decrease Value\"]")` |
| spinbutton:input@main | number |  |  | `page.locator("input:not([type=hidden])").nth(1) /* POSITIONAL: 2 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:2
