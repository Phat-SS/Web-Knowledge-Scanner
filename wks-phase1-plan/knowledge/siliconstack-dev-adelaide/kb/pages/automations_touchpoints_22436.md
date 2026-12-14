# WeCRM
- URL: `/automations/touchpoints/22436`
- Scanned: 2026-12-10T10:17:57.455Z · status: **ok** · verified locators: 108/199
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/trigger-categories`, `/marketing/common/trigger-departments`, `/marketing/common/cg-categories`, `/marketing/common/amenity-categories`, `/marketing/triggers/%7Bn%7D`, `/marketing/common/touchpoint-frequencies`, `/marketing/common/trigger/teleservice-settings`, `/sms/settings/brand-name`, `/marketing/common/parts-family-codes`, `/zns/profiles`, `/marketing/triggers/%7Bn%7D/executing-statuses`, `/marketing/common/users-edit-approval-queue`, `/marketing/common/cg-subcategories`, `/marketing/triggers/%7Bn%7D/workflows`, `/marketing/common/medium-types`, `/notification-hub/notifications/ws-ticket`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| generic:div@card | upload |  |  | `page.locator(".ant-upload").nth(0) /* POSITIONAL: 2 matches */` |
| button:span@card | upload |  |  | `page.locator(".ant-upload").nth(1) /* POSITIONAL: 2 matches */` |
| Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Description | textarea | max=1000 |  | `page.locator(".ant-form-item:has(label[title=\"Description\"]) textarea")` |
| combobox:div@card | select | required |  options(7): Sale, Service, Pre-Delivery, Custom, Prospect, Marketing, Part | `page.locator(".ant-select").nth(0) /* POSITIONAL: 11 matches */` |
| combobox:div@card#2 | select | disabled |  | `page.locator(".ant-select").nth(1) /* POSITIONAL: 11 matches */` |
| combobox:div@card#3 | select | required |  options(9+): Once, Daily, Weekly, Bi Weekly, Monthly, Bi Monthly, Quarterly, Semi Annually, Yearly | `page.locator(".ant-select").nth(2) /* POSITIONAL: 11 matches */` |
| combobox:div@card#4 | select | required |  options(7): Aftersales Marketing, Marketing - Sales, Parts, Accessories & Lifestyle Marketing, Service Marketing, Service Reminders & Proactive Care Communication, Service reminder, Technical Update | `page.locator(".ant-select").nth(3) /* POSITIONAL: 11 matches */` |
| combobox:div@card#5 | select |  |  options(9+): Service Due Reminder (SDR), Service Overdue Reminder (SOR), Lapsed Service Reminder (LSR), Complimentary Inspection Reminder (CIR), Appointment Reminder (APR), Service Thank You (STY), Repair Only Campaign (ROC), Recommendation Campaign (REC), Assurance Premium Service Due Reminder (APSDR) | `page.locator(".ant-select").nth(4) /* POSITIONAL: 11 matches */` |
| combobox:div@card#6 | multiselect |  |  options(9+): 861071 - Label, 861061 - User Manual, 861010 - Insert Sheets for Operating Instructions, 861075 - Installation Instructions, 862028 - Insertion Label, Tags, Labels, YLB000EA - Installation Instructions (Seg), 862029 - Information and Teaching Aids, C000090 - obsolete sales, T71115 - Toolbags | `page.locator(".ant-select").nth(5) /* POSITIONAL: 11 matches */` |
| checkbox:input@card | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(9) /* POSITIONAL: 35 matches */` |
| switch:button@card | switch |  |  | `page.locator(".ant-switch").nth(1) /* POSITIONAL: 11 matches */` |
| switch:button@card#2 | switch |  |  | `page.locator(".ant-switch").nth(2) /* POSITIONAL: 11 matches */` |
| combobox:div@card#7 | multiselect | disabled |  | `page.locator(".ant-select").nth(6) /* POSITIONAL: 11 matches */` |
| Increase Value | number | required |  | `page.locator("[aria-label=\"Increase Value\"]")` |
| Decrease Value | number | required |  | `page.locator("[aria-label=\"Decrease Value\"]")` |
| Batch Threshold | number | required |  | `page.locator(".ant-form-item:has(label[title=\"Batch Threshold\"]) input:not([type=hidden])")` |
| Email From Name | text | required max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Email From Name\"]) input:not([type=hidden])")` |
| Contact Name | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Contact Name\"]) input:not([type=hidden])")` |
| Contact Title | text | max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Contact Title\"]) input:not([type=hidden])")` |
| Email From Address | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Email From Address\"]) input:not([type=hidden])")` |
| Email Reply To | text | max=255 |  | `page.locator(".ant-form-item:has(label[title=\"Email Reply To\"]) input:not([type=hidden])")` |
| switch:button@card#3 | switch |  |  | `page.locator(".ant-switch").nth(3) /* POSITIONAL: 11 matches */` |
| switch:button@card#4 | switch |  |  | `page.locator(".ant-switch").nth(4) /* POSITIONAL: 11 matches */` |
| combobox:div@card#8 | select |  |  options(1): VW VietNam | `page.locator(".ant-select").nth(7) /* POSITIONAL: 11 matches */` |
| combobox:div@card#9 | select |  |  options(0):  | `page.locator(".ant-select").nth(8) /* POSITIONAL: 11 matches */` |
| switch:button@card#5 | switch |  |  | `page.locator(".ant-switch").nth(5) /* POSITIONAL: 11 matches */` |
| combobox:div@card#10 | select | disabled |  | `page.locator(".ant-select").nth(9) /* POSITIONAL: 11 matches */` |
| combobox:div@card#11 | select |  |  options(3): Day, Week, Month | `page.locator(".ant-select").nth(10) /* POSITIONAL: 11 matches */` |
| Monday | checkbox |  |  | `page.getByLabel("Monday", { exact: true })` |
| Tuesday | checkbox |  |  | `page.getByLabel("Tuesday", { exact: true })` |
| Wednesday | checkbox |  |  | `page.getByLabel("Wednesday", { exact: true })` |
| Thursday | checkbox |  |  | `page.getByLabel("Thursday", { exact: true })` |
| Friday | checkbox |  |  | `page.getByLabel("Friday", { exact: true })` |
| Saturday | checkbox |  |  | `page.getByLabel("Saturday", { exact: true })` |
| Sunday | checkbox |  |  | `page.getByLabel("Sunday", { exact: true })` |
| Time | radio |  |  | `page.getByLabel("Time", { exact: true })` |
| Select time | text |  |  | `page.getByPlaceholder("Select time", { exact: true })` |
| Interval | radio |  |  | `page.getByLabel("Interval", { exact: true })` |
| < 60 | text | disabled max=150 |  | `page.getByPlaceholder("< 60", { exact: true })` |
| Not Before | text | disabled |  | `page.locator(".ant-form-item:has(label[title=\"Not Before\"]) input:not([type=hidden])")` |
| Not After | text | disabled |  | `page.locator(".ant-form-item:has(label[title=\"Not After\"]) input:not([type=hidden])")` |
| switch:button@card#6 | switch |  |  | `page.locator(".ant-switch").nth(6) /* POSITIONAL: 11 matches */` |
| switch:button@card#7 | switch |  |  | `page.locator(".ant-switch").nth(7) /* POSITIONAL: 11 matches */` |
| switch:button@card#8 | switch |  |  | `page.locator(".ant-switch").nth(8) /* POSITIONAL: 11 matches */` |
| switch:button@card#9 | switch |  |  | `page.locator(".ant-switch").nth(9) /* POSITIONAL: 11 matches */` |
| switch:button@card#10 | switch |  |  | `page.locator(".ant-switch").nth(10) /* POSITIONAL: 11 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Change | button | primary |  | `page.locator("button:has(:text-is(\"Change\"))")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Recent Activity | tab |  |  | `page.getByRole("tab", { name: "Recent Activity", exact: true })` |
| Approval Queue (0) | tab |  |  | `page.getByRole("tab", { name: "Approval Queue (0)", exact: true })` |
| Report | tab |  |  | `page.getByRole("tab", { name: "Report", exact: true })` |
| Settings | tab |  |  | `page.getByRole("tab", { name: "Settings", exact: true })` |
| Change Log | tab |  |  | `page.getByRole("tab", { name: "Change Log", exact: true })` |
| Logs | tab |  |  | `page.getByRole("tab", { name: "Logs", exact: true })` |

## Tab: Recent Activity
Open with: `page.getByRole("tab", { name: "Recent Activity", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true })` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true })` |
| Export | button |  |  | `page.getByRole("button", { name: "download Export", exact: true })` |
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Created On | columnheader |  |  | `page.getByRole("columnheader", { name: "Created On" })` |
| Run At | columnheader |  |  | `page.getByRole("columnheader", { name: "Run At" })` |
| Completed On | columnheader |  |  | `page.getByRole("columnheader", { name: "Completed On" })` |
| Status | columnheader |  |  | `page.getByRole("columnheader", { name: "Status" })` |
| Email | columnheader |  |  | `page.getByRole("columnheader", { name: "Email" })` |
| SMS | columnheader |  |  | `page.getByRole("columnheader", { name: "SMS" })` |
| Call | columnheader |  |  | `page.getByRole("columnheader", { name: "Call" })` |
| Social | columnheader |  |  | `page.getByRole("columnheader", { name: "Social" })` |
| Zns | columnheader |  |  | `page.getByRole("columnheader", { name: "Zns" })` |
| WhatsApp | columnheader |  |  | `page.getByRole("columnheader", { name: "WhatsApp" })` |
| Total Customers | columnheader |  |  | `page.getByRole("columnheader", { name: "Total Customers" })` |
| Total Notification Sent | columnheader |  |  | `page.getByRole("columnheader", { name: "Total Notification Sent" })` |
| Delivered Notification | columnheader |  |  | `page.getByRole("columnheader", { name: "Delivered Notification" })` |
| Batch | columnheader |  |  | `page.locator("th:has(:text-is(\"Batch\"))").nth(1) /* POSITIONAL: 2 matches */` |
Table columns: Batch | Created On | Run At | Completed On | Status | Email | SMS | Call | Social | Zns | WhatsApp | Total Customers | Total Notification Sent | Delivered Notification | Batch

## Tab: Approval Queue (0)
Open with: `page.getByRole("tab", { name: "Approval Queue (0)", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Export | button |  |  | `page.locator("button:has(:text-is(\"Export\"))")` |
| caret-up | columnheader |  |  | **NO UNIQUE LOCATOR** |
| Created On | columnheader |  |  | `page.locator("th:has(:text-is(\"Created On\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Run At | columnheader |  |  | `page.locator("th:has(:text-is(\"Run At\"))")` |
| Completed On | columnheader |  |  | `page.locator("th:has(:text-is(\"Completed On\"))")` |
| Status | columnheader |  |  | `page.locator("th:has(:text-is(\"Status\"))")` |
| Email | columnheader |  |  | `page.locator("th:has(:text-is(\"Email\"))").nth(0) /* POSITIONAL: 2 matches */` |
| SMS | columnheader |  |  | `page.locator("th:has(:text-is(\"SMS\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Call | columnheader |  |  | `page.locator("th:has(:text-is(\"Call\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Social | columnheader |  |  | `page.locator("th:has(:text-is(\"Social\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Zns | columnheader |  |  | `page.locator("th:has(:text-is(\"Zns\"))")` |
| WhatsApp | columnheader |  |  | `page.locator("th:has(:text-is(\"WhatsApp\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Total Customers | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Customers\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Total Notification Sent | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Notification Sent\"))")` |
| Delivered Notification | columnheader |  |  | `page.locator("th:has(:text-is(\"Delivered Notification\"))")` |
| Batch | columnheader |  |  | `page.locator("th:has(:text-is(\"Batch\"))").nth(1) /* POSITIONAL: 3 matches */` |
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| Batch | columnheader |  |  | `page.getByRole("columnheader", { name: "Batch" })` |
| Created On | columnheader |  |  | `page.getByRole("columnheader", { name: "Created On" })` |
| Email | columnheader |  |  | `page.getByRole("columnheader", { name: "Email" })` |
| SMS | columnheader |  |  | `page.getByRole("columnheader", { name: "SMS" })` |
| Call | columnheader |  |  | `page.getByRole("columnheader", { name: "Call" })` |
| Mail | columnheader |  |  | `page.locator("th:has(:text-is(\"Mail\"))")` |
| Social | columnheader |  |  | `page.getByRole("columnheader", { name: "Social" })` |
| WhatsApp | columnheader |  |  | `page.getByRole("columnheader", { name: "WhatsApp" })` |
| Total Customers | columnheader |  |  | `page.getByRole("columnheader", { name: "Total Customers" })` |
Table columns: Batch | Created On | Run At | Completed On | Status | Email | SMS | Call | Social | Zns | WhatsApp | Total Customers | Total Notification Sent | Delivered Notification | Batch
Table columns: Batch | Created On | Email | SMS | Call | Mail | Social | WhatsApp | Total Customers

## Tab: Report
Open with: `page.getByRole("tab", { name: "Report", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Export | button |  |  | `page.locator("button:has(:text-is(\"Export\"))")` |
| caret-up | columnheader |  |  | `page.locator("[role=\"columnheader\"],th").nth(0) /* POSITIONAL: 29 matches */` |
| Created On | columnheader |  |  | `page.locator("th:has(:text-is(\"Created On\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Run At | columnheader |  |  | `page.locator("th:has(:text-is(\"Run At\"))")` |
| Completed On | columnheader |  |  | `page.locator("th:has(:text-is(\"Completed On\"))")` |
| Status | columnheader |  |  | `page.locator("th:has(:text-is(\"Status\"))")` |
| Email | columnheader |  |  | `page.locator("th:has(:text-is(\"Email\"))").nth(0) /* POSITIONAL: 2 matches */` |
| SMS | columnheader |  |  | `page.locator("th:has(:text-is(\"SMS\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Call | columnheader |  |  | `page.locator("th:has(:text-is(\"Call\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Social | columnheader |  |  | `page.locator("th:has(:text-is(\"Social\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Zns | columnheader |  |  | `page.locator("th:has(:text-is(\"Zns\"))")` |
| WhatsApp | columnheader |  |  | `page.locator("th:has(:text-is(\"WhatsApp\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Total Customers | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Customers\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Total Notification Sent | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Notification Sent\"))")` |
| Delivered Notification | columnheader |  |  | `page.locator("th:has(:text-is(\"Delivered Notification\"))")` |
| Batch | columnheader |  |  | `page.locator("th:has(:text-is(\"Batch\"))").nth(1) /* POSITIONAL: 3 matches */` |
| Batch | columnheader |  |  | `page.locator("th:has(:text-is(\"Batch\"))").nth(2) /* POSITIONAL: 3 matches */` |
| Created On | columnheader |  |  | `page.locator("th:has(:text-is(\"Created On\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Email | columnheader |  |  | `page.locator("th:has(:text-is(\"Email\"))").nth(1) /* POSITIONAL: 2 matches */` |
| SMS | columnheader |  |  | `page.locator("th:has(:text-is(\"SMS\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Call | columnheader |  |  | `page.locator("th:has(:text-is(\"Call\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Mail | columnheader |  |  | `page.locator("th:has(:text-is(\"Mail\"))")` |
| Social | columnheader |  |  | `page.locator("th:has(:text-is(\"Social\"))").nth(1) /* POSITIONAL: 2 matches */` |
| WhatsApp | columnheader |  |  | `page.locator("th:has(:text-is(\"WhatsApp\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Total Customers | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Customers\"))").nth(1) /* POSITIONAL: 2 matches */` |
Table columns: Batch | Created On | Run At | Completed On | Status | Email | SMS | Call | Social | Zns | WhatsApp | Total Customers | Total Notification Sent | Delivered Notification | Batch
Table columns: Batch | Created On | Email | SMS | Call | Mail | Social | WhatsApp | Total Customers
Table columns: Today | Yesterday | Week To Date | Last Week

## Tab: Change Log
Open with: `page.getByRole("tab", { name: "Change Log", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Export | button |  |  | `page.locator("button:has(:text-is(\"Export\"))")` |
| caret-up | columnheader |  |  | `page.locator("[role=\"columnheader\"],th").nth(0) /* POSITIONAL: 33 matches */` |
| Created On | columnheader |  |  | `page.locator("th:has(:text-is(\"Created On\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Run At | columnheader |  |  | `page.locator("th:has(:text-is(\"Run At\"))")` |
| Completed On | columnheader |  |  | `page.locator("th:has(:text-is(\"Completed On\"))")` |
| Status | columnheader |  |  | `page.locator("th:has(:text-is(\"Status\"))")` |
| Email | columnheader |  |  | `page.locator("th:has(:text-is(\"Email\"))").nth(0) /* POSITIONAL: 2 matches */` |
| SMS | columnheader |  |  | `page.locator("th:has(:text-is(\"SMS\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Call | columnheader |  |  | `page.locator("th:has(:text-is(\"Call\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Social | columnheader |  |  | `page.locator("th:has(:text-is(\"Social\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Zns | columnheader |  |  | `page.locator("th:has(:text-is(\"Zns\"))")` |
| WhatsApp | columnheader |  |  | `page.locator("th:has(:text-is(\"WhatsApp\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Total Customers | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Customers\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Total Notification Sent | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Notification Sent\"))")` |
| Delivered Notification | columnheader |  |  | `page.locator("th:has(:text-is(\"Delivered Notification\"))")` |
| Batch | columnheader |  |  | `page.locator("th:has(:text-is(\"Batch\"))").nth(1) /* POSITIONAL: 3 matches */` |
| Batch | columnheader |  |  | `page.locator("th:has(:text-is(\"Batch\"))").nth(2) /* POSITIONAL: 3 matches */` |
| Created On | columnheader |  |  | `page.locator("th:has(:text-is(\"Created On\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Email | columnheader |  |  | `page.locator("th:has(:text-is(\"Email\"))").nth(1) /* POSITIONAL: 2 matches */` |
| SMS | columnheader |  |  | `page.locator("th:has(:text-is(\"SMS\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Call | columnheader |  |  | `page.locator("th:has(:text-is(\"Call\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Mail | columnheader |  |  | `page.locator("th:has(:text-is(\"Mail\"))")` |
| Social | columnheader |  |  | `page.locator("th:has(:text-is(\"Social\"))").nth(1) /* POSITIONAL: 2 matches */` |
| WhatsApp | columnheader |  |  | `page.locator("th:has(:text-is(\"WhatsApp\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Total Customers | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Customers\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Start date | text |  |  | `page.getByPlaceholder("Start date", { exact: true }).nth(2) /* POSITIONAL: 3 matches */` |
| End date | text |  |  | `page.getByPlaceholder("End date", { exact: true }).nth(2) /* POSITIONAL: 3 matches */` |
Table columns: Batch | Created On | Run At | Completed On | Status | Email | SMS | Call | Social | Zns | WhatsApp | Total Customers | Total Notification Sent | Delivered Notification | Batch
Table columns: Batch | Created On | Email | SMS | Call | Mail | Social | WhatsApp | Total Customers
Table columns: Today | Yesterday | Week To Date | Last Week
Table columns: What Changed | Event | Change Details | Performed By

## Tab: Logs
Open with: `page.getByRole("tab", { name: "Logs", exact: true })`
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Export | button |  |  | `page.locator("button:has(:text-is(\"Export\"))")` |
| caret-up | columnheader |  |  | `page.locator("[role=\"columnheader\"],th").nth(0) /* POSITIONAL: 34 matches */` |
| Created On | columnheader |  |  | `page.locator("th:has(:text-is(\"Created On\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Run At | columnheader |  |  | `page.locator("th:has(:text-is(\"Run At\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Completed On | columnheader |  |  | `page.locator("th:has(:text-is(\"Completed On\"))")` |
| Status | columnheader |  |  | `page.locator("th:has(:text-is(\"Status\"))")` |
| Email | columnheader |  |  | `page.locator("th:has(:text-is(\"Email\"))").nth(0) /* POSITIONAL: 2 matches */` |
| SMS | columnheader |  |  | `page.locator("th:has(:text-is(\"SMS\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Call | columnheader |  |  | `page.locator("th:has(:text-is(\"Call\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Social | columnheader |  |  | `page.locator("th:has(:text-is(\"Social\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Zns | columnheader |  |  | `page.locator("th:has(:text-is(\"Zns\"))")` |
| WhatsApp | columnheader |  |  | `page.locator("th:has(:text-is(\"WhatsApp\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Total Customers | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Customers\"))").nth(0) /* POSITIONAL: 2 matches */` |
| Total Notification Sent | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Notification Sent\"))")` |
| Delivered Notification | columnheader |  |  | `page.locator("th:has(:text-is(\"Delivered Notification\"))")` |
| Batch | columnheader |  |  | `page.locator("th:has(:text-is(\"Batch\"))").nth(1) /* POSITIONAL: 3 matches */` |
| Batch | columnheader |  |  | `page.locator("th:has(:text-is(\"Batch\"))").nth(2) /* POSITIONAL: 3 matches */` |
| Created On | columnheader |  |  | `page.locator("th:has(:text-is(\"Created On\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Email | columnheader |  |  | `page.locator("th:has(:text-is(\"Email\"))").nth(1) /* POSITIONAL: 2 matches */` |
| SMS | columnheader |  |  | `page.locator("th:has(:text-is(\"SMS\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Call | columnheader |  |  | `page.locator("th:has(:text-is(\"Call\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Mail | columnheader |  |  | `page.locator("th:has(:text-is(\"Mail\"))")` |
| Social | columnheader |  |  | `page.locator("th:has(:text-is(\"Social\"))").nth(1) /* POSITIONAL: 2 matches */` |
| WhatsApp | columnheader |  |  | `page.locator("th:has(:text-is(\"WhatsApp\"))").nth(1) /* POSITIONAL: 2 matches */` |
| Total Customers | columnheader |  |  | `page.locator("th:has(:text-is(\"Total Customers\"))").nth(1) /* POSITIONAL: 2 matches */` |
Table columns: Batch | Created On | Run At | Completed On | Status | Email | SMS | Call | Social | Zns | WhatsApp | Total Customers | Total Notification Sent | Delivered Notification | Batch
Table columns: Batch | Created On | Email | SMS | Call | Mail | Social | WhatsApp | Total Customers
Table columns: Today | Yesterday | Week To Date | Last Week
Table columns: Run At | Run By | Completed At | Approval Enabled | Approval Email

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr&up.route
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/trigger-categories` → 200
- GET `/marketing/common/trigger-departments` → 200
- GET `/marketing/common/cg-categories` → 200
- GET `/marketing/common/amenity-categories` → 200
- GET `/marketing/triggers/%7Bn%7D` → 200
- GET `/marketing/common/touchpoint-frequencies` → 200
- GET `/marketing/common/trigger/teleservice-settings` → 200
- GET `/sms/settings/brand-name` → 200
- GET `/marketing/common/parts-family-codes` → 200
- GET `/zns/profiles` → 200 ?fe
- GET `/marketing/triggers/%7Bn%7D/executing-statuses` → 200
- GET `/marketing/common/users-edit-approval-queue` → 200
- GET `/marketing/common/cg-subcategories` → 200 ?campaignCategoryId
- GET `/marketing/triggers/%7Bn%7D/workflows` → 200
- GET `/marketing/common/medium-types` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/marketing/triggers/%7Bn%7D/batches` → 200 ?page&pageSize&fe
- GET `/report/report-list` → 200
- POST `/report/report-list/execution` → 200 body{reportId,parameters}
- GET `/marketing/common/changes` → 200 ?docName&docKey
- GET `/marketing/common/trigger-log/%7Bn%7D` → 200
- GET `/marketing/audit-logs/trigger/%7Bn%7D` → 200 ?page&pageSize
- GET `/marketing/triggers/%7Bn%7D/execution-logs` → 200

## Warnings
- unverified_interactive:24
