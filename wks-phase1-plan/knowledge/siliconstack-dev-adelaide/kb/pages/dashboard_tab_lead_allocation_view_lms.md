# WeCRM
- URL: `/dashboard?tab=lead-allocation&view=lms`
- Scanned: 2026-12-10T09:47:53.804Z · status: **ok** · verified locators: 41/51
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/lms/common/type`, `/lms/common/stage`, `/report/report-list`, `/core/organisations/informations`, `/notification-hub/notifications/ws-ticket`, `/core/common/organization`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| switch:button@main | switch |  |  | `page.locator(".ant-switch")` |
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Export | button |  |  | `page.getByRole("button", { name: "download Export", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Lead Overall Report | tab |  |  | `page.getByRole("tab", { name: "Lead Overall Report", exact: true })` |
| Lead Allocation | tab |  |  | `page.getByRole("tab", { name: "Lead Allocation", exact: true })` |
| KPI leaderboard | tab |  |  | `page.getByRole("tab", { name: "KPI leaderboard", exact: true })` |

## Other controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Lead | columnheader |  |  | `page.locator("th:has(:text-is(\"Lead\"))")` |
| Dealer | columnheader |  |  | `page.getByRole("columnheader", { name: "Dealer" })` |
| Vehicle | columnheader |  |  | `page.getByRole("columnheader", { name: "Vehicle" })` |
| Lead Status | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead Status" })` |
| Lead Type | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead Type" })` |
| Lead Score | columnheader |  |  | `page.getByRole("columnheader", { name: "Lead Score" })` |
| Sales Owner | columnheader |  |  | `page.getByRole("columnheader", { name: "Sales Owner" })` |
| Enquiry Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Enquiry Date" })` |
| Updated Date | columnheader |  |  | `page.getByRole("columnheader", { name: "Updated Date" })` |

## Tables
1. columns: Lead | Dealer | Vehicle | Lead Status | Stage | Lead Type | Lead Score | Sales Owner | Enquiry Date | Updated Date
   - rows seen: 0, sortable: Lead, Dealer, Vehicle, Lead Status, Lead Type, Lead Score, Sales Owner, Enquiry Date, Updated Date, selection: false, pagination: false
   - row actions: none

## Tab: Lead Overall Report
Open with: `page.getByRole("tab", { name: "Lead Overall Report", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| City/Province | select |  |  | `page.locator(".ant-card:has(.ant-card-head-title:text-is(\"Lead Acquisition by Ward\"))").locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"City/Province\"))")` |
| Model | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Leads | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Converted | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Conversion Rate | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Trend | columnheader |  |  | **NO UNIQUE LOCATOR** |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
Table columns: Rank | Sales Representative | Lead Count | Dealership
Table columns: Rank | Sales Representative | Revenue | Dealership
Table columns: Lead Type / Sales Owner | <5 Days | 5–10 Days | >10 Days
Table columns: Model | Leads | Converted | Conversion Rate | Trend
Table columns: Lead | Dealer | Vehicle | Lead Status | Stage | Lead Type | Lead Score | Sales Owner | Enquiry Date | Updated Date

## Tab: KPI leaderboard
Open with: `page.getByRole("tab", { name: "KPI leaderboard", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| City/Province | select |  |  | `page.locator(".ant-card:has(.ant-card-head-title:text-is(\"Lead Acquisition by Ward\"))").locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"City/Province\"))")` |
| Model | columnheader |  |  | `page.locator("th:has(:text-is(\"Model\"))")` |
| Leads | columnheader |  |  | `page.locator("th:has(:text-is(\"Leads\"))")` |
| Converted | columnheader |  |  | `page.locator("th:has(:text-is(\"Converted\"))")` |
| Conversion Rate | columnheader |  |  | `page.locator("th:has(:text-is(\"Conversion Rate\"))")` |
| Trend | columnheader |  |  | `page.locator("th:has(:text-is(\"Trend\"))")` |
| combobox:div@main | select |  |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 2 matches */` |
| Monthly | tab |  |  | `page.getByRole("tab", { name: "Monthly", exact: true })` |
| Quarterly | tab |  |  | `page.getByRole("tab", { name: "Quarterly", exact: true })` |
| Yearly | tab |  |  | `page.getByRole("tab", { name: "Yearly", exact: true })` |
| Previous Period | button |  |  | `page.locator("[role=\"button\"],button").nth(11) /* POSITIONAL: 13 matches */` |
| textbox:input@main | text |  |  | `page.locator("input:not([type=hidden])").nth(11) /* POSITIONAL: 12 matches */` |
| Next period | button |  |  | `page.locator("[role=\"button\"],button").nth(12) /* POSITIONAL: 13 matches */` |
Table columns: Rank | Sales Representative | Lead Count | Dealership
Table columns: Rank | Sales Representative | Revenue | Dealership
Table columns: Lead Type / Sales Owner | <5 Days | 5–10 Days | >10 Days
Table columns: Model | Leads | Converted | Conversion Rate | Trend
Table columns: Lead | Dealer | Vehicle | Lead Status | Stage | Lead Type | Lead Score | Sales Owner | Enquiry Date | Updated Date
Table columns: Rank | Sales Owner | New LeadWeight –% | OpportunitiesWeight –% | Test DriveWeight –% | Overall KPI | Result | Target | Actual | KPI pts | Target | Actual | KPI pts | Target | Actual | KPI pts | Rank | Sales Owner | Overall KPI | Result

## API calls observed
- GET `/_packages/importmap.json` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.username&up.email&up.route&up.dealership
- GET `/identity/sessions/current` → 200
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/lms/common/type` → 200 ?fe
- GET `/lms/common/stage` → 200
- GET `/report/report-list` → 200
- GET `/core/organisations/informations` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/organization` → 200
- GET `/lms/leads/report-view` → 200 ?page&pageSize&fe
- GET `/core/common/state` → 200 ?fe
- POST `/report/report-list/execution` → 200 ?name&crm_report_requestId body{parameters,reportId}
- GET `/lms/kpi-leaderboards` → 200 ?periodType&periodYear&periodNumber&page&pageSize
