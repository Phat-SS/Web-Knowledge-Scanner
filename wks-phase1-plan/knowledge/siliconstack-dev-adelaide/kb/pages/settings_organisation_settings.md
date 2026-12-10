# WeCRM
- URL: `/settings/organisation-settings`
- Scanned: 2026-12-10T10:09:13.285Z · status: **ok** · verified locators: 53/53
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/notification-hub/commons/user-notifi-center`, `/dealer/appearance-setting`, `/identity/user-profile`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/core/version/latest`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/ws-ticket`

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |

## Links
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Organisation Configuration Organisation management & settings | link |  |  | `page.getByRole("link", { name: "setting Organisation Configuration Organisation management & settings", exact: true })` |
| Organisation Amenities Configure organisation amenities | link |  |  | `page.getByRole("link", { name: "coffee Organisation Amenities Configure organisation amenities", exact: true })` |
| Organisation Weblinks Configure Organisation's Weblinks | link |  |  | `page.getByRole("link", { name: "link Organisation Weblinks Configure Organisation's Weblinks", exact: true })` |
| CC Alert Email Configuration Config CC Alert Email Recipients | link |  |  | `page.getByRole("link", { name: "setting CC Alert Email Configuration Config CC Alert Email Recipients", exact: true })` |
| SSS Alert Email Configuration Config SSS Alert Email Recipients | link |  |  | `page.getByRole("link", { name: "setting SSS Alert Email Configuration Config SSS Alert Email Recipients", exact: true })` |
| WEP Email Configuration Config WEP Email Recipients | link |  |  | `page.getByRole("link", { name: "setting WEP Email Configuration Config WEP Email Recipients", exact: true })` |
| Organisation Template Assets (Images) Manage Organisation Template Assets | link |  |  | `page.getByRole("link", { name: "picture Organisation Template Assets (Images) Manage Organisation Template Assets", exact: true })` |
| Loyalty Settings Manage Loyalty Settings | link |  |  | `page.getByRole("link", { name: "crown Loyalty Settings Manage Loyalty Settings", exact: true })` |
| Call Centre Dispositions Call Centre Dispositions | link |  |  | `page.getByRole("link", { name: "phone Call Centre Dispositions Call Centre Dispositions", exact: true })` |
| Task Outcome Task Management Outcome | link |  |  | `page.getByRole("link", { name: "snippets Task Outcome Task Management Outcome", exact: true })` |
| Reason Management | link |  |  | `page.getByRole("link", { name: "phone Reason Management", exact: true })` |
| Type of Customer Settings Manage types of customer | link |  |  | `page.getByRole("link", { name: "idcard Type of Customer Settings Manage types of customer", exact: true })` |
| Store Management Managing Store | link |  |  | `page.getByRole("link", { name: "shop Store Management Managing Store", exact: true })` |
| Third-Party Integrations Third-Party Integrations Management & Settings | link |  |  | `page.getByRole("link", { name: "shop Third-Party Integrations Third-Party Integrations Management & Settings", exact: true })` |
| LMS Setup Default Sale Owner | link |  |  | `page.getByRole("link", { name: "funnel-plot LMS Setup Default Sale Owner", exact: true })` |
| KPI setup Set pipeline targets for your sales owners by month, quarter or year. | link |  |  | `page.getByRole("link", { name: "aim KPI setup Set pipeline targets for your sales owners by month, quarter or year.", exact: true })` |
| KPI weights One weight set applies to every sales owner. Monthly, quarterly and yearly KPI all use the set in effect whe | link |  |  | `page.getByRole("link", { name: "KPI weights One weight set applies to every sales owner. Monthly, quarterly and yearly KPI all use the set in effect whe" })` |
| Reviews Configuration Reviews management & settings | link |  |  | `page.getByRole("link", { name: "star Reviews Configuration Reviews management & settings", exact: true })` |
| Templates Create review & rating response templates | link |  |  | `page.getByRole("link", { name: "snippets Templates Create review & rating response templates", exact: true })` |
| Service Unsatisfaction Reason | link |  |  | `page.getByRole("link", { name: "phone Service Unsatisfaction Reason", exact: true })` |
| Service Satisfaction Branding Configure the Google review link, logo and banner by Make or Dealership | link |  |  | `page.getByRole("link", { name: "link Service Satisfaction Branding Configure the Google review link, logo and banner by Make or Dealership", exact: true })` |
| Appearance Settings Modify system’s looks, fonts, sizes, colors, ect. | link |  |  | `page.getByRole("link", { name: "setting Appearance Settings Modify system’s looks, fonts, sizes, colors, ect.", exact: true })` |
| User Management | link |  |  | `page.getByRole("link", { name: "setting User Management", exact: true })` |
| User Group Management Manage user groups structure | link |  |  | `page.getByRole("link", { name: "setting User Group Management Manage user groups structure", exact: true })` |
| AI Agent Auto Reply Configure settings for automated AI agent replies | link |  |  | `page.getByRole("link", { name: "robot AI Agent Auto Reply Configure settings for automated AI agent replies", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/core/version/latest` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200
