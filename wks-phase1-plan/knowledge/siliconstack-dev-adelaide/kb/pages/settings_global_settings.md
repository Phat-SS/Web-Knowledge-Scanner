# WeCRM
- URL: `/settings/global-settings`
- Scanned: 2026-12-10T10:01:01.402Z · status: **ok** · verified locators: 53/53
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`, `/notification-hub/notifications/unread-count`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Organisation Group Settings Configure Organisation Group Settings | link |  |  | `page.getByRole("link", { name: "setting Organisation Group Settings Configure Organisation Group Settings", exact: true })` |
| Global Template Assets (Images) Manage Global Template Assets | link |  |  | `page.getByRole("link", { name: "picture Global Template Assets (Images) Manage Global Template Assets", exact: true })` |
| Global Amenities Manage Global Ammenities | link |  |  | `page.getByRole("link", { name: "picture Global Amenities Manage Global Ammenities", exact: true })` |
| Global Coupon Management Global Coupon Management | link |  |  | `page.getByRole("link", { name: "gift Global Coupon Management Global Coupon Management", exact: true })` |
| Organisation Management Manage and create new organisation via Setup Wizard | link |  |  | `page.getByRole("link", { name: "laptop Organisation Management Manage and create new organisation via Setup Wizard", exact: true })` |
| Global Weblinks Manage and create new weblinks | link |  |  | `page.getByRole("link", { name: "link Global Weblinks Manage and create new weblinks", exact: true })` |
| Vehicles Configure the MSPs for scheduled maintenance recommendations | link |  |  | `page.getByRole("link", { name: "car Vehicles Configure the MSPs for scheduled maintenance recommendations", exact: true })` |
| Service Plans Configure the MSPs for scheduled maintenance recommendations | link |  |  | `page.getByRole("link", { name: "car Service Plans Configure the MSPs for scheduled maintenance recommendations", exact: true })` |
| Vehicle Pricing Configure the Vehicle Pricing | link |  |  | `page.getByRole("link", { name: "car Vehicle Pricing Configure the Vehicle Pricing", exact: true })` |
| Accessories Configure the Accessories | link |  |  | `page.getByRole("link", { name: "car Accessories Configure the Accessories", exact: true })` |
| Global User Management | link |  |  | `page.getByRole("link", { name: "usergroup-add Global User Management", exact: true })` |
| Role Customisation | link |  |  | `page.getByRole("link", { name: "safety Role Customisation", exact: true })` |
| Variable Management Configure Variable Management | link |  |  | `page.getByRole("link", { name: "setting Variable Management Configure Variable Management", exact: true })` |
| Master Call Centre Call Types | link |  |  | `page.getByRole("link", { name: "api Master Call Centre Call Types", exact: true })` |
| Master Call Centre Disposition | link |  |  | `page.getByRole("link", { name: "api Master Call Centre Disposition", exact: true })` |
| Tag Management Manage all Campaign tags | link |  |  | `page.getByRole("link", { name: "tag Tag Management Manage all Campaign tags", exact: true })` |
| Campaign Launch Blackouts Blackout Period Management | link |  |  | `page.getByRole("link", { name: "api Campaign Launch Blackouts Blackout Period Management", exact: true })` |
| Banner Settings Upload the image banner for the Campaign Gallery & Touchpoint List | link |  |  | `page.getByRole("link", { name: "setting Banner Settings Upload the image banner for the Campaign Gallery & Touchpoint List", exact: true })` |
| Exclusion Customers | link |  |  | `page.getByRole("link", { name: "user Exclusion Customers", exact: true })` |
| Emergency Plan | link |  |  | `page.getByRole("link", { name: "user Emergency Plan", exact: true })` |
| List Builder Component Control Modify and manage presets from List Builder Component for dealer list | link |  |  | `page.getByRole("link", { name: "database List Builder Component Control Modify and manage presets from List Builder Component for dealer list", exact: true })` |
| Teleservice Ticket Visibility Configuration Set the display period for TS tickets shown on the interface | link |  |  | `page.getByRole("link", { name: "Teleservice Ticket Visibility Configuration Set the display period for TS tickets shown on the interface", exact: true })` |
| Service Unsatisfaction Reason | link |  |  | `page.getByRole("link", { name: "Service Unsatisfaction Reason", exact: true })` |
| Lead Appointment Event Type | link |  |  | `page.getByRole("link", { name: "Lead Appointment Event Type", exact: true })` |
| Survey Metric Thresholds Configure survey metric thresholds | link |  |  | `page.getByRole("link", { name: "setting Survey Metric Thresholds Configure survey metric thresholds", exact: true })` |
| Notification Permissions Manage notification subscribers and delivery. | link |  |  | `page.getByRole("link", { name: "bell Notification Permissions Manage notification subscribers and delivery.", exact: true })` |
| Task Permissions Manage who can access each task type. | link |  |  | `page.getByRole("link", { name: "safety Task Permissions Manage who can access each task type.", exact: true })` |
| Survey Questions Manage Survey Questions | link |  |  | `page.getByRole("link", { name: "smile Survey Questions Manage Survey Questions", exact: true })` |
| Automation Configuration Manage and configure the touchpoints | link |  |  | `page.getByRole("link", { name: "cluster Automation Configuration Manage and configure the touchpoints", exact: true })` |
| Automation List Approval Queue Manage the batches that are generated and require Approval queue | link |  |  | `page.getByRole("link", { name: "cluster Automation List Approval Queue Manage the batches that are generated and require Approval queue", exact: true })` |
| Automation Monitoring Monitoring daily automation batch generation and delivery failures | link |  |  | `page.getByRole("link", { name: "cluster Automation Monitoring Monitoring daily automation batch generation and delivery failures", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/notification-hub/notifications/unread-count` → 200
