# 0 Total Leads By DealershipNo data found
- URL: `/reports/lms-report`
- Scanned: 2026-12-10T09:58:06.312Z · status: **ok** · verified locators: 22/22
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/identity/user-profile`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/common/state`, `/report/report-list`, `/notification-hub/notifications/ws-ticket`
- Headings: 0 Total Leads By DealershipNo data found · 0 % · Sale Pipeline Stage Distribution · Lead Source · Qualified VS Unqualified · Payment Method Distribution · Lead Classification Type · Lead Acquisition by Province/City · Lead Acquisition by Ward · Lead Acquisition Performance Ranking · Sales Revenue Ranking by Sales Representative · Sale Trends By Model (Top 10)

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| City/Province | select |  |  options(8): Australian Capital Territory, New South Wales, Northern Territory, Queensland, South Australia, Tasmania, Victoria, Western Australia | `page.locator(".ant-card:has(.ant-card-head-title:text-is(\"Lead Acquisition by Ward\"))").locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"City/Province\"))")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Model | columnheader |  |  | `page.getByRole("columnheader", { name: "Model" })` |
| Leads | columnheader |  |  | `page.getByRole("columnheader", { name: "Leads" })` |
| Converted | columnheader |  |  | `page.getByRole("columnheader", { name: "Converted" })` |
| Conversion Rate | columnheader |  |  | `page.getByRole("columnheader", { name: "Conversion Rate" })` |
| Trend | columnheader |  |  | `page.getByRole("columnheader", { name: "Trend" })` |

## Tables
1. (card "Lead Acquisition Performance Ranking") columns: Rank | Sales Representative | Lead Count | Dealership
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none
2. (card "Sales Revenue Ranking by Sales Representative") columns: Rank | Sales Representative | Revenue | Dealership
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none
3. (card "Conversion Rate By Car Model") columns: Model | Leads | Converted | Conversion Rate | Trend
   - rows seen: 0, sortable: Model, Leads, Converted, Conversion Rate, Trend, selection: false, pagination: false
   - row actions: none

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/common/state` → 200 ?fe
- GET `/report/report-list` → 200
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
- GET `/notification-hub/notifications/ws-ticket` → 200
