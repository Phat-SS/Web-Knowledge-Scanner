# Kiểm tra điều khiển và thao tác theo bản ghi

Đã kiểm tra lại 32 điều khiển. Xác minh được 32 kết quả. Đã quan sát 1 lần mở tab mới khác nhau theo trang nguồn, phần tử và URL đích.

## Điều khiển

| Trang | Điều khiển | Kết quả |
|---|---|---|
| /dashboard?view=lms | City/Province | Mở danh sách |
| /dashboard?tab=lead-allocation&view=lms | Combobox | Mở danh sách |
| /dashboard?tab=kpi-leaderboard&view=lms | Lead Allocation | Chuyển đến /dashboard?tab=lead-allocation&view=lms |
| /dashboard?tab=kpi-leaderboard&view=lms | Quarterly | Chọn tab |
| /dashboard?tab=kpi-leaderboard&view=lms | Yearly | Chọn tab |
| /marketing/campaign-gallery | All Categories | Mở danh sách |
| /marketing/campaign-gallery | All Medium Types | Mở danh sách |
| /marketing/campaign-gallery | Newest to Oldest | Mở danh sách |
| /marketing/campaign-manager | Combobox | Mở danh sách |
| /marketing/campaign-manager | Combobox | Mở danh sách |
| /marketing/campaign-manager | Combobox | Mở danh sách |
| /marketing/campaign-pipeline | Combobox | Mở danh sách |
| /marketing/campaign-pipeline | Combobox | Mở danh sách |
| /marketing/campaign-pipeline | Combobox | Mở danh sách |
| /marketing/campaign-pipeline | Combobox | Mở danh sách |
| /marketing/campaign-pipeline | Combobox | Mở danh sách |
| /marketing/list-builder | Combobox | Mở danh sách |
| /marketing/list-builder | Combobox | Mở danh sách |
| /marketing/list-builder | Combobox | Mở danh sách |
| /marketing/list-builder | Combobox | Mở danh sách |
| /marketing/list-builder | Combobox | Mở danh sách |
| /marketing/templates | Combobox | Mở danh sách |
| /marketing/templates | Combobox | Mở danh sách |
| /marketing/templates | Combobox | Mở danh sách |
| /automations/touchpoints | Combobox | Mở danh sách |
| /automations/touchpoints | Combobox | Mở danh sách |
| /task-management | Combobox | Mở danh sách |
| /reports/historical | View Report | Chuyển đến /reports/report-detail |
| /reports/historical | View Report | Chuyển đến /reports/report-detail |
| /reports/organisation-reports | Survey Report | Chuyển đến /reports/survey-report |
| /reports/organisation-reports | Email Collection | Chuyển đến /reports/email-collection |
| /call-centre | Pending Calls (17) | Chuyển đến /call-centre?tab=pending-calls |

## Chức năng theo bản ghi

### /customers/customer-list

- Customer record · opens_new_tab
- Details · open_record_view · /customers/customer-list/2338204/details · First Name, Last Name, Email, Mobile, Notes, Phone, Cancel, Save
- History · open_record_view · /customers/customer-list/2338204/history
- Vehicles · open_record_view · /customers/customer-list/2338204/vehicles · Add Vehicle, Search, Filters

### /customers/transient-customer

- Customer (record link) · open_record_view · /customers/customer-list/2338294/overview
- Details · open_record_view · /customers/customer-list/2338294/details
- History · open_record_view · /customers/customer-list/2338294/history
- Vehicles · open_record_view · /customers/customer-list/2338294/vehicles
- Change Log · open_record_view · /customers/customer-list/2338294/change-log
- Overview · open_record_view · /customers/customer-list/2338294/overview
- More actions · record_menu · Add Note

### /marketing/campaign-manager

- More actions · record_menu · Duplicate, Test Launch, Cancel
- Record link · open_record_view · /marketing/campaign-manager/campaign-request/16012
- Campaign Name - record · open_record_view · /marketing/campaign-manager/campaign-request/16012 · View, Campaign ID, Campaign Gallery Name, Campaign Name, Email From Address, Email From Name, Edit
- more · opens_overlay · Duplicate, Test Launch, Cancel
- Edit · state_change · Close, save
- Edit · state_change · Save, Email, save, Close, Notes (0)

### /marketing/list-builder

- More actions · record_menu · Edit, Duplicate, Delete
- Record link · open_record_view · /marketing/list-builder/25417
- Lists - record · open_record_view · /marketing/list-builder/25417 · Contact List, Export
- more · opens_overlay · Edit, Duplicate, Delete

### /marketing/templates

- More actions · opens_overlay · Duplicate, Delete

### /automations/touchpoints

- More actions · opens_overlay · Duplicate

## Tab mới

- https://crm.siliconstack.com.au/customers/customer-list → Customer record → https://crm.siliconstack.com.au/customers/customer-list/2338204/overview · `div:nth-of-type(2) > div > div > table > tbody > tr:nth-of-type(1) > td > div > div:nth-of-type(1) > div > div > span > strong > a`

[Chi tiết từng thao tác, locator và điều kiện quan sát](record-followup.json).

[Record tabs, fields and verified locators](record-sections.json).

[Locator trong m?n h?nh chi ti?t b?n ghi](record-detail-pages.json).
