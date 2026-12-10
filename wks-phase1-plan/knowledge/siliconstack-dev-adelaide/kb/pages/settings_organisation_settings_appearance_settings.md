# WeCRM
- URL: `/settings/organisation-settings/appearance-settings`
- Scanned: 2026-12-10T10:09:25.478Z · status: **ok** · verified locators: 20/42
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| generic:div@card | upload |  |  | `page.locator(".ant-upload").nth(0) /* POSITIONAL: 12 matches */` |
| button:span@card | upload |  |  | `page.locator(".ant-upload").nth(1) /* POSITIONAL: 12 matches */` |
| generic:div@card#2 | upload |  |  | `page.locator(".ant-upload").nth(2) /* POSITIONAL: 12 matches */` |
| button:span@card#2 | upload |  |  | `page.locator(".ant-upload").nth(3) /* POSITIONAL: 12 matches */` |
| textbox:input@card | text | max=150 |  | `page.locator("input:not([type=hidden])").nth(3) /* POSITIONAL: 10 matches */` |
| textbox:input@card#2 | text | max=150 |  | `page.locator("input:not([type=hidden])").nth(4) /* POSITIONAL: 10 matches */` |
| combobox:div@card | select |  |  options(6): Default System Font, Arial, Gill Sans, Tahoma, Trebuchet MS, Verdana | `page.locator(".ant-select")` |
| generic:div@card#3 | upload |  |  | `page.locator(".ant-upload").nth(4) /* POSITIONAL: 12 matches */` |
| button:span@card#3 | upload |  |  | `page.locator(".ant-upload").nth(5) /* POSITIONAL: 12 matches */` |
| generic:div@card#4 | upload |  |  | `page.locator(".ant-upload").nth(6) /* POSITIONAL: 12 matches */` |
| button:span@card#4 | upload |  |  | `page.locator(".ant-upload").nth(7) /* POSITIONAL: 12 matches */` |
| textbox:textarea@card | textarea |  |  | `page.locator("textarea").nth(0) /* POSITIONAL: 3 matches */` |
| generic:div@card#5 | upload |  |  | `page.locator(".ant-upload").nth(8) /* POSITIONAL: 12 matches */` |
| button:span@card#5 | upload |  |  | `page.locator(".ant-upload").nth(9) /* POSITIONAL: 12 matches */` |
| generic:div@card#6 | upload |  |  | `page.locator(".ant-upload").nth(10) /* POSITIONAL: 12 matches */` |
| button:span@card#6 | upload |  |  | `page.locator(".ant-upload").nth(11) /* POSITIONAL: 12 matches */` |
| textbox:textarea@card#2 | textarea |  |  | `page.locator("textarea").nth(1) /* POSITIONAL: 3 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Reset To Default | button |  |  | `page.getByRole("button", { name: "Reset To Default" })` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save Changes | button | disabled primary |  | `page.getByRole("button", { name: "Save Changes", exact: true })` |
| Change | button | primary |  | `page.getByRole("button", { name: "Change", exact: true }).nth(1) /* POSITIONAL: 12 matches */` |
| Change | button | primary |  | `page.getByRole("button", { name: "Change", exact: true }).nth(3) /* POSITIONAL: 12 matches */` |
| Change | button | primary |  | `page.getByRole("button", { name: "Change", exact: true }).nth(5) /* POSITIONAL: 12 matches */` |
| Change | button | primary |  | `page.getByRole("button", { name: "Change", exact: true }).nth(7) /* POSITIONAL: 12 matches */` |
| Change | button | primary |  | `page.getByRole("button", { name: "Change", exact: true }).nth(9) /* POSITIONAL: 12 matches */` |
| Change | button | primary |  | `page.getByRole("button", { name: "Change", exact: true }).nth(11) /* POSITIONAL: 12 matches */` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:22
