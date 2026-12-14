# WeCRM
- URL: `/settings/global-settings/coupon`
- Scanned: 2026-12-10T10:03:16.320Z · status: **partial** · verified locators: 22/24
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/core/version/latest`, `/marketing/common/coupon-types`, `/marketing/coupons`, `/core/common/grouping`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| combobox:div@main | select |  |  options(4): 10 / page, 20 / page, 30 / page, 40 / page | `page.locator(".ant-select").nth(3) /* POSITIONAL: 4 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(6) /* POSITIONAL: 7 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Coupon | button | primary |  | `page.getByRole("button", { name: "Add Coupon", exact: true })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Coupon Name | columnheader |  |  | `page.getByRole("columnheader", { name: "Coupon Name" })` |
| Amount | columnheader |  |  | `page.getByRole("columnheader", { name: "Amount" })` |
| Expiration | columnheader |  |  | `page.getByRole("columnheader", { name: "Expiration" })` |

## Tables
1. columns: Coupon Name | Amount | Expiration | Grouping | Action
   - rows seen: 10, sortable: Coupon Name, Amount, Expiration, selection: false, pagination: true (Viewing 1-10 of 53)
   - row actions: more

## Transitions
- Add Coupon → `/settings/global-settings/coupon/add`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/core/version/latest` → 200
- GET `/marketing/common/coupon-types` → 200 ?page&pageSize&count&fe
- GET `/marketing/coupons` → 200 ?page&pageSize&fe
- GET `/core/common/grouping` → 200 ?fe
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- opener_no_overlay:button:filters@main
- unverified_interactive:2
