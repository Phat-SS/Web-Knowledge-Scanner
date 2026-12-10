# Campaign Details
- URL: `/marketing/setup-campaign-quick`
- Scanned: 2026-12-10T09:50:48.991Z · status: **ok** · verified locators: 21/25
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/tags`, `/marketing/common/cg-categories`, `/marketing/common/cg-types`, `/core/common/grouping`, `/notification-hub/notifications/ws-ticket`
- Headings: Campaign Details · Summary

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Campaign Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Campaign Name\"]) input:not([type=hidden])")` |
| Template ID | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Template ID\"]) input:not([type=hidden])")` |
| combobox:div@card | select | required |  options(2): Sales, Service | `page.locator(".ant-select").nth(0) /* POSITIONAL: 4 matches */` |
| combobox:div@card#2 | select | required |  options(7): Aftersales Marketing, Marketing - Sales, Parts, Accessories & Lifestyle Marketing, Service Marketing, Service Reminders & Proactive Care Communication, Service reminder, Technical Update | `page.locator(".ant-select").nth(1) /* POSITIONAL: 4 matches */` |
| cg groupings | multiselect |  |  options(10+): 5, A branch new group, abc, adasdas, Adelaide, Adelaide MINI Garage, AdelaideBMW, AL Maddington, AL Melville, AL Midland | `page.locator(".ant-select.select-input__cg-groupings")` |
| combobox:div@card#3 | multiselect |  |  options(10+): 2 check max-length tag check max-length tagcheck max-length tagc2 check max-length tag check max-length tagcheck max-lengt2 check max-length tag check max-length tagcheck max-lengtheck max-length t, 2 check max-length tag check max-length tagcheck max-length tagcheck max-length t, [number], tết, 2 check max-length tag check max-length tagcheck max-length tagcheck max-length tagcheck max-length, Mua sắm cuối Năm, Vui vẻ, Việtt Nammm, tt, zzzz test | `page.locator(".ant-select").nth(3) /* POSITIONAL: 4 matches */` |
| Description | textarea | max=1000 |  | `page.locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| checkbox:input@card | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(7) /* POSITIONAL: 8 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Continue | button | primary |  | `page.getByRole("button", { name: "Continue", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/tags` → 200 ?page&pageSize
- GET `/marketing/common/cg-categories` → 200
- GET `/marketing/common/cg-types` → 200
- GET `/core/common/grouping` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:4
