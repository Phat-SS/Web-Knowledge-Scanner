# WeCRM
- URL: `/marketing/setup-campaign`
- Scanned: 2026-12-10T09:50:40.788Z · status: **ok** · verified locators: 23/40
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/marketing/common/cg-types`, `/marketing/tags`, `/marketing/common/cg-categories`, `/marketing/common/unlayer/merge-tags`, `/marketing/common/recommended-target-customers`, `/marketing/common/parts-family-codes`, `/core/common/grouping`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Campaign Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Campaign Name\"]) input:not([type=hidden])")` |
| Template ID | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Template ID\"]) input:not([type=hidden])")` |
| Description | textarea | max=1000 |  | `page.locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| combobox:div@card | select | required |  options(2): Sales, Service | `page.locator(".ant-select").nth(0) /* POSITIONAL: 6 matches */` |
| combobox:div@card#2 | select | required |  options(7): Aftersales Marketing, Marketing - Sales, Parts, Accessories & Lifestyle Marketing, Service Marketing, Service Reminders & Proactive Care Communication, Service reminder, Technical Update | `page.locator(".ant-select").nth(1) /* POSITIONAL: 6 matches */` |
| combobox:div@card#3 | multiselect | required |  options(9+): @chang test, @cheng cheng, @test, [Eager] Andy builder, [Eager] Andy Campain list builder, 01, 1, 1 Tai No, 1 tai Save Query | `page.locator(".ant-select").nth(2) /* POSITIONAL: 6 matches */` |
| cg groupings | multiselect |  |  options(10+): 5, A branch new group, abc, adasdas, Adelaide, Adelaide MINI Garage, AdelaideBMW, AL Maddington, AL Melville, AL Midland | `page.locator(".ant-select.select-input__cg-groupings")` |
| combobox:div@card#4 | multiselect |  |  options(10+): 2 check max-length tag check max-length tagcheck max-length tagc2 check max-length tag check max-length tagcheck max-lengt2 check max-length tag check max-length tagcheck max-lengtheck max-length t, 2 check max-length tag check max-length tagcheck max-length tagcheck max-length t, [number], tết, 2 check max-length tag check max-length tagcheck max-length tagcheck max-length tagcheck max-length, Mua sắm cuối Năm, Vui vẻ, Việtt Nammm, tt, zzzz test | `page.locator(".ant-select").nth(4) /* POSITIONAL: 6 matches */` |
| combobox:div@card#5 | multiselect |  |  options(10+): 861071 - Label, 861061 - User Manual, 861010 - Insert Sheets for Operating Instructions, 861075 - Installation Instructions, 862028 - Insertion Label, Tags, Labels, YLB000EA - Installation Instructions (Seg), 862029 - Information and Teaching Aids, C000090 - obsolete sales, T71115 - Toolbags, YLB000BAF - Owner Manuals F-Series (Seg) | `page.locator(".ant-select").nth(5) /* POSITIONAL: 6 matches */` |
| checkbox:input@card | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(9) /* POSITIONAL: 16 matches */` |
| Email | text |  |  | `page.locator("div").nth(160) /* POSITIONAL: 202 matches */` |
| checkbox:input@card#2 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(11) /* POSITIONAL: 16 matches */` |
| SMS | text |  |  | `page.locator("div").nth(163) /* POSITIONAL: 202 matches */` |
| checkbox:input@card#3 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(12) /* POSITIONAL: 16 matches */` |
| Call Centre Call | text |  |  | `page.locator("div").nth(166) /* POSITIONAL: 202 matches */` |
| checkbox:input@card#4 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(13) /* POSITIONAL: 16 matches */` |
| WhatsApp | text |  |  | `page.locator("div").nth(169) /* POSITIONAL: 202 matches */` |
| checkbox:input@card#5 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(14) /* POSITIONAL: 16 matches */` |
| ZNS | text |  |  | `page.getByRole("button", { name: "ZNS", exact: true })` |
| checkbox:input@card#6 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(15) /* POSITIONAL: 16 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Finish Setup | button | disabled primary |  | `page.getByRole("button", { name: "Finish Setup", exact: true })` |
| Close | button |  |  | `page.getByRole("button", { name: "Close", exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| Close | button |  |  | `page.getByRole("button", { name: "Close", exact: true }).nth(1) /* POSITIONAL: 2 matches */` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Email | tab |  |  | `page.getByRole("tab", { name: "Email", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/marketing/common/cg-types` → 200
- GET `/marketing/tags` → 200 ?page&pageSize
- GET `/marketing/common/cg-categories` → 200
- GET `/marketing/common/unlayer/merge-tags` → 200
- GET `/marketing/common/recommended-target-customers` → 200
- GET `/marketing/common/parts-family-codes` → 200
- GET `/core/common/grouping` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- unverified_interactive:17
