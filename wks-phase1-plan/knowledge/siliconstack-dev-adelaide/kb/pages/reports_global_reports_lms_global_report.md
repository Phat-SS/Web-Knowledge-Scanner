# Sale Pipeline Stage Distribution
- URL: `/reports/global-reports/lms-global-report`
- Scanned: 2026-12-10T09:56:03.291Z · status: **ok** · verified locators: 35/37
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/user-profile`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/common/state`, `/report/report-list`, `/core/common/organization`, `/notification-hub/notifications/ws-ticket`
- Headings: Sale Pipeline Stage Distribution · Lead Source · Qualified VS Unqualified · Payment Method Distribution · Lead Classification Type · Lead Acquisition by Province/City · Lead Acquisition by Ward · Lead Acquisition Performance Ranking · Sales Revenue Ranking by Sales Representative · Lead Aging (By Lead Type) · Sale Trends By Model (Top 10) · Conversion Rate By Car Model

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| City/Province | select |  |  options(8): Australian Capital Territory, New South Wales, Northern Territory, Queensland, South Australia, Tasmania, Victoria, Western Australia | `page.locator(".ant-card:has(.ant-card-head-title:text-is(\"Lead Acquisition by Ward\"))").locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"City/Province\"))")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Lead Overall Report | tab |  |  | `page.getByRole("tab", { name: "Lead Overall Report", exact: true })` |
| Lead Allocation | tab |  |  | `page.getByRole("tab", { name: "Lead Allocation", exact: true })` |

## Tables
1. (card "Lead Acquisition Performance Ranking") columns: Rank | Sales Representative | Lead Count | Dealership
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none
2. (card "Sales Revenue Ranking by Sales Representative") columns: Rank | Sales Representative | Revenue | Dealership
   - rows seen: 0, sortable: none, selection: false, pagination: false
   - row actions: none

## Tab: Lead Allocation
Open with: `page.getByRole("tab", { name: "Lead Allocation", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Model | columnheader |  |  | `page.locator("th:has(:text-is(\"Model\"))")` |
| Leads | columnheader |  |  | `page.locator("th:has(:text-is(\"Leads\"))")` |
| Converted | columnheader |  |  | `page.locator("th:has(:text-is(\"Converted\"))")` |
| Conversion Rate | columnheader |  |  | `page.locator("th:has(:text-is(\"Conversion Rate\"))")` |
| Trend | columnheader |  |  | `page.locator("th:has(:text-is(\"Trend\"))")` |
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |
| Export | button |  |  | `page.getByRole("button", { name: "download Export", exact: true })` |
| Lead | columnheader |  |  | `page.locator("th:has(:text-is(\"Lead\"))")` |
| Dealer | columnheader |  |  | `page.getByRole("columnheader", { name: "Dealer" })` |
| Vehicle | columnheader |  |  | `page.getByRole("columnheader", { name: "Vehicle" })` |
| Lead Status | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead Status" })` |
| Lead Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead Type" })` |
| Lead Score | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead Score" })` |
| Sales Owner | columnheader |  |  | `page.getByRole("columnheader", { name: "Sales Owner" })` |
| Enquiry Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Enquiry Date" })` |
| Updated Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Updated Date" })` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(8) /* POSITIONAL: 9 matches */` |
Table columns: Rank | Sales Representative | Lead Count | Dealership
Table columns: Rank | Sales Representative | Revenue | Dealership
Table columns: Lead Type / Sales Owner | <5 Days | 5–10 Days | >10 Days
Table columns: Model | Leads | Converted | Conversion Rate | Trend
Table columns: Lead | Dealer | Vehicle | Lead Status | Stage | Lead Type | Lead Score | Sales Owner | Enquiry Date | Updated Date

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/user-profile` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/common/state` → 200 ?fe
- GET `/report/report-list` → 200
- GET `/core/common/organization` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/lms/common/stage` → 200
- GET `/lms/leads/report-view` → 200 ?page&pageSize&fe
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
