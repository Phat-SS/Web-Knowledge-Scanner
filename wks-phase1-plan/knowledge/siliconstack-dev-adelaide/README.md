# CRM-Dev · Adelaide Mini Garage

[Kiểm tra 32 điều khiển và chức năng theo bản ghi](atlas/record-followup.md)

[Mục lục JSON](atlas/index.json) · [Độ phủ theo URL](atlas/coverage.json) · [Các lần mở tab mới](atlas/new-tabs.json) · [Chuyển trạng thái](runs/741375c3-40db-4a2f-8eb9-035d05303561-6c1dba03-6f97-4754-b597-65d313ab5286/transitions.yaml) · [Index YAML của scanner](runs/741375c3-40db-4a2f-8eb9-035d05303561-6c1dba03-6f97-4754-b597-65d313ab5286/index.yaml)

Bản quét ghi nhận 127 trang hoặc biến thể URL, 251 trạng thái và 9402 lượt phần tử theo trạng thái. Cùng một nút có thể xuất hiện trong nhiều trạng thái.

Trong JSON của từng trang, controls ghi nhãn quan sát được, vai trò, locator và trạng thái điều khiển. Nhãn null nghĩa là chưa xác định được tên. CSS có locatorEvidence = unique_same_node đã được kiểm tra khớp duy nhất và đúng nút DOM tại thời điểm chụp. Locator có positional = true phụ thuộc cấu trúc trang. Dữ liệu iframe có phạm vi riêng. metadata cung cấp tiêu đề, cột bảng và các mẫu thao tác theo dòng khi có.

Để lần theo một tính năng, tra source trong states cùng tệp rồi đọc destination hoặc destinations. opens_new_tab là sự kiện đã quan sát; target = _blank là thuộc tính khai báo. no_change_observed cho biết đã bấm nhưng chưa thấy giao diện đổi trong khoảng theo dõi. Thao tác thay đổi dữ liệu, điều kiện phụ thuộc bản ghi và chức năng ngoài quyền hiện tại có thể còn thiếu.

## 1. Login

[Quy trình và locator đăng nhập](atlas/01-login.json).

## 2. Dashboard

- [/dashboard](https://crm.siliconstack.com.au/dashboard) · [Phần tử và trạng thái](atlas/02-0.json) · [Chi tiết](atlas/details-02-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-02-0.json).
  - Điều khiển gồm Lead Overall Report, Lead Allocation, KPI leaderboard, Search, Export, Monthly, Quarterly, Yearly, Previous Period, Next period.
  - Nhóm giao diện và trường gồm SALE PIPELINE STAGE DISTRIBUTION, No Data, LEAD SOURCE, QUALIFIED VS UNQUALIFIED, PAYMENT METHOD DISTRIBUTION, LEAD CLASSIFICATION TYPE, LEAD ACQUISITION BY PROVINCE/CITY, LEAD ACQUISITION BY WARD, Select a province/city to view lead acquisition by ward, LEAD ACQUISITION PERFORMANCE RANKING, SALES REVENUE RANKING BY SALES REPRESENTATIVE, LEAD AGING (BY LEAD TYPE), SALE TRENDS BY MODEL (TOP 10), CONVERSION RATE BY CAR MODEL.
  - 5 trạng thái, 3 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.
- [/dashboard?view=lms&tab=lead-overall-report](https://crm.siliconstack.com.au/dashboard?view=lms&tab=lead-overall-report) · [Phần tử và trạng thái](atlas/02-1.json) · [Chi tiết](atlas/details-02-1.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-02-1.json).
  - Điều khiển gồm Lead Overall Report, Lead Allocation, KPI leaderboard, Search, Export, Monthly, Quarterly, Yearly, Previous Period, Next period.
  - Nhóm giao diện và trường gồm SALE PIPELINE STAGE DISTRIBUTION, No Data, LEAD SOURCE, QUALIFIED VS UNQUALIFIED, PAYMENT METHOD DISTRIBUTION, LEAD CLASSIFICATION TYPE, LEAD ACQUISITION BY PROVINCE/CITY, LEAD ACQUISITION BY WARD, Select a province/city to view lead acquisition by ward, LEAD ACQUISITION PERFORMANCE RANKING, SALES REVENUE RANKING BY SALES REPRESENTATIVE, LEAD AGING (BY LEAD TYPE), SALE TRENDS BY MODEL (TOP 10), CONVERSION RATE BY CAR MODEL.
  - 5 trạng thái, 3 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.
- [/dashboard?view=lms&tab=lead-allocation](https://crm.siliconstack.com.au/dashboard?view=lms&tab=lead-allocation) · [Phần tử và trạng thái](atlas/02-2.json) · [Chi tiết](atlas/details-02-2.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-02-2.json).
  - Điều khiển gồm Lead Overall Report, Lead Allocation, KPI leaderboard, Search, Export, Monthly, Quarterly, Yearly, Previous Period, Next period.
  - 4 trạng thái, 2 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.
- [/dashboard?view=lms&tab=kpi-leaderboard](https://crm.siliconstack.com.au/dashboard?view=lms&tab=kpi-leaderboard) · [Phần tử và trạng thái](atlas/02-3.json) · [Chi tiết](atlas/details-02-3.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-02-3.json).
  - Điều khiển gồm Lead Overall Report, Lead Allocation, KPI leaderboard, Monthly, Quarterly, Yearly, Previous Period, Next period.
  - 4 trạng thái, 1 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 3. Communication Hub

[Communication Hub: filters, conversation details and verified locators](atlas/communication-hub.json)

- [/communication-hub](https://crm.siliconstack.com.au/communication-hub) · [Phần tử và trạng thái](atlas/03-0.json) · [Chi tiết](atlas/details-03-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-03-0.json).
  - Nhóm giao diện và trường gồm Please select a conversation to view details.
  - 2 trạng thái, 0 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 4. Customer Search

[Customer detail tabs, controls and navigation](atlas/customer-search-detail.json)

[Customer Search criteria and verified locators](atlas/customer-search-criteria.json)

- [/customers/customer-list](https://crm.siliconstack.com.au/customers/customer-list) · [Phần tử và trạng thái](atlas/04-0.json) · [Chi tiết](atlas/details-04-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-04-0.json).
  - Điều khiển gồm Enter a keyword, Search.
  - 3 trạng thái, 1 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 5. Transient Customer

- [/customers/transient-customer](https://crm.siliconstack.com.au/customers/transient-customer) · [Phần tử và trạng thái](atlas/05-0.json) · [Chi tiết](atlas/details-05-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-05-0.json).
  - Điều khiển gồm Enter a keyword, Search.
  - 3 trạng thái, 1 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 6. Campaign Gallery

- [/marketing/campaign-gallery](https://crm.siliconstack.com.au/marketing/campaign-gallery) · [Phần tử và trạng thái](atlas/06-0.json) · [Chi tiết](atlas/details-06-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-06-0.json).
  - Điều khiển gồm Search, Filters, Clear Filter, Share, Request, Multi Request.
  - 4 trạng thái, 2 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 7. Campaign Manager

- [/marketing/campaign-manager](https://crm.siliconstack.com.au/marketing/campaign-manager) · [Phần tử và trạng thái](atlas/07-0.json) · [Chi tiết](atlas/details-07-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-07-0.json).
  - Điều khiển gồm Create, Request, Search, Filters, Start date, End date, Clear Filter, Finish Setup, Close, Email, SMS, Call Centre Call, WhatsApp, ZNS.
  - Nhóm giao diện và trường gồm Campaign Gallery/Campaign Setup, Campaign Name, Template ID, Description, Campaign Type, Campaign Categories, Recommended Target Customers, Grouping, Tags, Parts Family Code, Email, SMS, Call Centre Call, WhatsApp, ZNS, No email template selected.
  - 5 trạng thái, 3 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 8. Campaign Calendar

- [/marketing/campaign-calendar](https://crm.siliconstack.com.au/marketing/campaign-calendar) · [Phần tử và trạng thái](atlas/08-0.json) · [Chi tiết](atlas/details-08-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-08-0.json).
  - Điều khiển gồm Create, Request, Today, Week, Month, Finish Setup, Close, Email, SMS, Call Centre Call, WhatsApp, ZNS, Search, Filters, Clear Filter, Share, Multi Request.
  - Nhóm giao diện và trường gồm Week, Month, Campaign Gallery/Campaign Setup, Campaign Name, Template ID, Description, Campaign Type, Campaign Categories, Recommended Target Customers, Grouping, Tags, Parts Family Code, Email, SMS, Call Centre Call, WhatsApp, ZNS, No email template selected.
  - 9 trạng thái, 5 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 9. Campaign Pipeline

- [/marketing/campaign-pipeline](https://crm.siliconstack.com.au/marketing/campaign-pipeline) · [Phần tử và trạng thái](atlas/09-0.json) · [Chi tiết](atlas/details-09-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-09-0.json).
  - Điều khiển gồm Download, Search, Filters, Start date, End date, Clear Filter.
  - 2 trạng thái, 1 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 10. List Builder

- [/marketing/list-builder](https://crm.siliconstack.com.au/marketing/list-builder) · [Phần tử và trạng thái](atlas/10-0.json) · [Chi tiết](atlas/details-10-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-10-0.json).
  - Điều khiển gồm New List, Search, Filters, Start date, End date, Clear Filter, More actions.
  - 5 trạng thái, 3 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 11. Templates

- [/marketing/templates](https://crm.siliconstack.com.au/marketing/templates) · [Phần tử và trạng thái](atlas/11-0.json) · [Chi tiết](atlas/details-11-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-11-0.json).
  - Điều khiển gồm Create, Search, Saved Presets, Filters, Clear Filter, Close, Email, SMS, Call Centre Call, Mail, Survey, Push Notification, Partial, Zalo, WhatsApp, Internal, Cancel, Next.
  - 6 trạng thái, 3 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 12. Automation / Touchpoints

- [/automations/touchpoints](https://crm.siliconstack.com.au/automations/touchpoints) · [Phần tử và trạng thái](atlas/12-0.json) · [Chi tiết](atlas/details-12-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-12-0.json).
  - Điều khiển gồm Search.
  - 2 trạng thái, 0 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 13. Leads

- [/lead-management](https://crm.siliconstack.com.au/lead-management) · [Phần tử và trạng thái](atlas/13-0.json) · [Chi tiết](atlas/details-13-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-13-0.json).
  - Điều khiển gồm Export, Create New, Stage, Status, Search, Assign All Leads, All, Qualified, Unqualified, Won, Lost, Filters, Clear Filter, Close, Add Note, Increase Value, Decrease Value, Cancel, Create.
  - Nhóm giao diện và trường gồm All, Qualified, Unqualified, Won, Lost.
  - 4 trạng thái, 2 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 14. Teleservice / Ticket Review

- [/teleservice/ticket-review](https://crm.siliconstack.com.au/teleservice/ticket-review) · [Phần tử và trạng thái](atlas/14-0.json) · [Chi tiết](atlas/details-14-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-14-0.json).
  - Điều khiển gồm Export, Search, Filters, Clear All, CBS, CCM, BAT, TYRE.
  - 6 trạng thái, 4 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 15. Teleservice Report

- [/teleservice/teleservice-report](https://crm.siliconstack.com.au/teleservice/teleservice-report) · [Phần tử và trạng thái](atlas/15-0.json) · [Chi tiết](atlas/details-15-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-15-0.json).
  - Điều khiển gồm Export, CBS, BAT, CCM, TYRE.
  - Nhóm giao diện và trường gồm CBS, BAT, CCM, TYRE, No data found.
  - 2 trạng thái, 0 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 16. Task Management

- [/task-management](https://crm.siliconstack.com.au/task-management) · [Phần tử và trạng thái](atlas/16-0.json) · [Chi tiết](atlas/details-16-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-16-0.json).
  - Điều khiển gồm Task List, List, Board, Search, Assigned To Me, Response Waiting, Filters, Clear All, Create Task, Close, Cancel, Create.
  - 6 trạng thái, 3 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 17. Review Management

- [/review-management](https://crm.siliconstack.com.au/review-management) · [Phần tử và trạng thái](atlas/17-0.json) · [Chi tiết](atlas/details-17-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-17-0.json).
  - Điều khiển gồm Start Connecting.
  - 1 trạng thái, 0 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.
  - Giới hạn ghi nhận: redirect_to_/review-management/start-connecting.

## 18. Organisation Report

- [/reports/organisation-reports](https://crm.siliconstack.com.au/reports/organisation-reports) · [Phần tử và trạng thái](atlas/18-0.json) · [Chi tiết](atlas/details-18-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-18-0.json).
  - Điều khiển gồm Campaign ROI, Campaign Count, Historical Data, Vehicle Normalisation, Unassigned Vehicle, Appointments, Repair Order Counts, Deal Counts, Historical Integration Files, Full ROI, Agent Leaderboard Report, Organisation Usage, SMS, Teleservice Report Notification Journey Progress Notification Effectiveness, Click Through Report Campaign Performance Campaign Trend Over Time, Dials Per Hour Report, Survey Report, Email Collection, No Contact, Opt Out, Customer Recovery, Declined Repairs, Open and Click, Survey, All Loyalty Member, Vehicle Ownership Management, Duplicate Lead Report, LMS Report, KPI leaderboard, Search, Clear Filter, Start date, End date, Export To CSV, View Report….
  - Nhóm giao diện và trường gồm Organisation Reports/Campaign ROI, Organisation Reports/Campaign Count, No data found, Organisation Reports/Historical Data, Date Range, Organisation Reports/Deals Count Report, Organisation Reports/Vehicle Normalisation Report, Search, Type, Organisation Reports/Unassigned Vehicle Report, Organisation Reports/Appointments, Organisation Reports/Repair Order Counts, Organisation Reports/Historical Integration Files, Status, Organisation Reports/Full ROI Report, Notification Range, Result Window, Organisation Reports/Agent Leaderboard Report, Organisation Reports/Organisation Usage Report, Organisation, Organisation Reports/SMS Report, Organisation Reports/Teleservice Report, CBS, BAT.
  - 30 trạng thái, 29 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 19. Global Reports

- [/reports/global-reports](https://crm.siliconstack.com.au/reports/global-reports) · [Phần tử và trạng thái](atlas/19-0.json) · [Chi tiết](atlas/details-19-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-19-0.json).
  - Điều khiển gồm Full ROI, Email/SMS Tracking Report, Teleservice Report Notification Journey Progress Notification Effectiveness, Click Through Report Campaign Performance Campaign Trend Over Time, Outstanding Cases (LIVE), Contact Centre Results Report, Dials Per Hour Report, Agent Leaderboard Report, Task Management Report, Survey Report, Global Campaign Count, LMS Global Report, Download, Start date, End date, Clear Filter, Email, SMS, Export, CBS, BAT, CCM, TYRE, Outbound Calls, Inbound Report, New Calls, Campaigns, Show Priority, Filters, Clear All, Sales Survey, Service Survey, Show Dealer List, Export CSV, By category….
  - Nhóm giao diện và trường gồm Global Reports/Full ROI Report, Notification Range, Result Window, Organisation, Category Type, Global Reports/Email/SMS Tracking Report, Global Reports/Teleservice Report, CBS, BAT, CCM, TYRE, No data found, Global Reports/Click Through Report, Global Reports/Outstanding Cases (LIVE), Initiated, Rescheduled, All, Global Reports/Contact Centre Results Report, Global Reports/Dials Per Hour, Global Reports/Agent Leaderboard Report, Global Reports/Task Management Report, Global Reports/Survey Report, Global Reports/Global Campaign Count, Campaigns by Category - Dealers comparison.
  - 20 trạng thái, 18 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 20. Call Centre

- [/call-centre](https://crm.siliconstack.com.au/call-centre) · [Phần tử và trạng thái](atlas/20-0.json) · [Chi tiết](atlas/details-20-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-20-0.json).
  - Điều khiển gồm Call, Dial, Close, Overall, Completed Calls, Pending Calls (17), Start date, End date, Manage Reps, Download, Search, Filters, Clear Filter.
  - 3 trạng thái, 1 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 21. Organisation Settings

- [/settings/organisation-settings](https://crm.siliconstack.com.au/settings/organisation-settings) · [Phần tử và trạng thái](atlas/21-0.json) · [Chi tiết](atlas/details-21-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-21-0.json).
  - Điều khiển gồm Organisation Configuration Organisation management & settings, Organisation Amenities Configure organisation amenities, Organisation Weblinks Configure Organisation's Weblinks, CC Alert Email Configuration Config CC Alert Email Recipients, SSS Alert Email Configuration Config SSS Alert Email Recipients, WEP Email Configuration Config WEP Email Recipients, Organisation Template Assets (Images) Manage Organisation Template Assets, Loyalty Settings Manage Loyalty Settings, Call Centre Dispositions Call Centre Dispositions, Task Outcome Task Management Outcome, Reason Management, Type of Customer Settings Manage types of customer, Store Management Managing Store, Third-Party Integrations Third-Party Integrations Management & Settings, LMS Setup Default Sale Owner, KPI setup Set pipeline targets for your sales owners by month, quarter or year., Reviews Configuration Reviews management & settings, Templates Create review & rating response templates, Service Unsatisfaction Reason, Appearance Settings Modify system’s looks, fonts, sizes, colors, ect., User Management, User Group Management Manage user groups structure, AI Agent Auto Reply Configure settings for automated AI agent replies, Fake Email, Sales, After Sales, Service, Parts, Save, Back, Next, Add Amenity, Search, Unselect All, Remove From List….
  - Nhóm giao diện và trường gồm Organisation Settings/Organisation Setup Wizard, Organisation Name, Organisation License Number, Grouping, Fake Email, Organisation Code, Xtime Code, Reply to Email, Country, Timezone, Email Domain, Synchronize Data, Display Sample Data, Production Mode, Mailbox, URL, Google Map URL, zzzzzz, DUYQ, Name, Department Phone Number, Department Email Address, Address, State/ Territory.
  - 27 trạng thái, 25 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.

## 22. Global Settings

- [/settings/global-settings](https://crm.siliconstack.com.au/settings/global-settings) · [Phần tử và trạng thái](atlas/22-0.json) · [Chi tiết](atlas/details-22-0.json)
  - [T?n, vai tr? v? locator Playwright ?? ki?m tra](atlas/locators-22-0.json).
  - Điều khiển gồm Organisation Group Settings Configure Organisation Group Settings, Global Template Assets (Images) Manage Global Template Assets, Global Amenities Manage Global Ammenities, Global Coupon Management Global Coupon Management, Organisation Management Manage and create new organisation via Setup Wizard, Global Weblinks Manage and create new weblinks, Vehicles Configure the MSPs for scheduled maintenance recommendations, Service Plans Configure the MSPs for scheduled maintenance recommendations, Vehicle Pricing Configure the Vehicle Pricing, Accessories Configure the Accessories, Global User Management, Role Customisation, Variable Management Configure Variable Management, Master Call Centre Call Types, Master Call Centre Disposition, Tag Management Manage all Campaign tags, Campaign Launch Blackouts Blackout Period Management, Banner Settings Upload the image banner for the Campaign Gallery & Touchpoint List, Exclusion Customers, Emergency Plan, Service Unsatisfaction Reason, Lead Appointment Event Type, Survey Metric Thresholds Configure survey metric thresholds, Notification Permissions Manage notification subscribers and delivery., Task Permissions Manage who can access each task type., Survey Questions Manage Survey Questions, Automation Configuration Manage and configure the touchpoints, Automation List Approval Queue Manage the batches that are generated and require Approval queue, Automation Monitoring Monitoring daily automation batch generation and delivery failures, Add Group, Search, Search by file name or author, Start date, End date, Upload….
  - Nhóm giao diện và trường gồm Global Settings/Organisation Group Settings, Global Settings/Asset Library, Asset, Global Settings/Global Amenities, Global Settings/Global Coupon Management, Global Settings/Organisation Management, Global Settings/Global Weblinks, Global Settings/Vehicles, Global Settings/Service Plans, Global Settings/Vehicle Pricing, Global Settings/Accessories, Global Settings/Role Customisation, Global Settings/Variable Management, Global Settings/Master Call Centre Call Types, Global Settings/Master Call Centre Disposition, Global Settings/Tag Management, Global Settings/Campaign Launch Blackouts, Global Settings/Banner Settings, Global Settings/Exclusion Customers, Global Settings/Emergency Plan, Global Settings/List Builder Component Control, Object Field Category, Global Settings/Teleservice Ticket Visibility Configuration, Global Settings/Service Unsatisfaction Reason.
  - 32 trạng thái, 30 quan sát sau click, 0 lần mở tab mới, 0 thao tác chưa xác minh.
