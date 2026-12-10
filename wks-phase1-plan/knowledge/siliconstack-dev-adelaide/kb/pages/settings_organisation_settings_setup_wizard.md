# WeCRM
- URL: `/settings/organisation-settings/setup-wizard` (redirects to `/settings/organisation-settings/setup-wizard/information`)
- Scanned: 2026-12-10T10:34:08.976Z · status: **ok** · verified locators: 45/72
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/identity/user-profile`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/organisations/steps`, `/core/common/state`, `/dealer/weblinks`, `/core/common/countries`, `/dealer/contacts`, `/core/organisations/informations`, `/dealer/common/contacts`, `/core/common/grouping`, `/notification-hub/notifications/ws-ticket`, `/core/common/timezones`, `/core/common/postcode`, `/core/common/suburb`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Organisation Name | text | required disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Organisation Name\"]) input:not([type=hidden])")` |
| Organisation License Number | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Organisation License Number\"]) input:not([type=hidden])")` |
| combobox:div@card | multiselect |  |  options(10+): 5, A branch new group, abc, adasdas, Adelaide, AL Maddington, AL Melville, AL Midland, AL Morley, AL Wanneroo | `page.locator(".ant-select").nth(0) /* POSITIONAL: 8 matches */` |
| Fake Email | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Fake Email\"]) input:not([type=hidden])")` |
| Organisation Code | text | max=10 |  | `page.locator(".ant-form-item:has(label[title=\"Organisation Code\"]) input:not([type=hidden])")` |
| Xtime Code | text | max=20 |  | `page.locator(".ant-form-item:has(label[title=\"Xtime Code\"]) input:not([type=hidden])")` |
| Reply to Email | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Reply to Email\"]) input:not([type=hidden])")` |
| combobox:div@card#2 | select |  |  options(6): Việt Nam, Singapore, New Zealand, Jordan, Indonesia, Australia | `page.locator(".ant-select").nth(1) /* POSITIONAL: 8 matches */` |
| combobox:div@card#3 | select |  |  options(9+): Antarctica/Macquarie, Australia/Adelaide, Australia/Brisbane, Australia/Broken_Hill, Australia/Darwin, Australia/Eucla, Australia/Hobart, Australia/Lindeman, Australia/Lord_Howe | `page.locator(".ant-select").nth(2) /* POSITIONAL: 8 matches */` |
| Email Domain | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Email Domain\"]) input:not([type=hidden])")` |
| switch:button@card | switch | disabled |  | `page.locator(".ant-switch").nth(0) /* POSITIONAL: 3 matches */` |
| switch:button@card#2 | switch |  |  | `page.locator(".ant-switch").nth(1) /* POSITIONAL: 3 matches */` |
| switch:button@card#3 | switch |  |  | `page.locator(".ant-switch").nth(2) /* POSITIONAL: 3 matches */` |
| Mailbox | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Mailbox\"]) input:not([type=hidden])")` |
| URL | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"URL\"]) input:not([type=hidden])")` |
| Google Map URL | text | max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Google Map URL\"]) input:not([type=hidden])")` |
| zzzzzz | text | required max=500 |  | `page.locator(".ant-form-item:has(label[title=\"zzzzzz\"]) input:not([type=hidden])")` |
| DUYQ | text | required max=500 |  | `page.locator(".ant-form-item:has(label[title=\"DUYQ\"]) input:not([type=hidden])")` |
| combobox:div@card#4 | select | disabled |  | `page.locator(".ant-select").nth(3) /* POSITIONAL: 8 matches */` |
| Department Phone Number | text | disabled max=20 |  | `page.locator(".ant-form-item:has(label[title=\"Department Phone Number\"]) input:not([type=hidden])")` |
| Department Email Address | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Department Email Address\"]) input:not([type=hidden])")` |
| Address | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Address\"]) input:not([type=hidden])")` |
| combobox:div@card#5 | select | disabled |  | `page.locator(".ant-select").nth(4) /* POSITIONAL: 8 matches */` |
| combobox:div@card#6 | select | disabled |  | `page.locator(".ant-select").nth(5) /* POSITIONAL: 8 matches */` |
| combobox:div@card#7 | select | disabled |  | `page.locator(".ant-select").nth(6) /* POSITIONAL: 8 matches */` |
| combobox:div@card#8 | select | disabled |  | `page.locator(".ant-select").nth(7) /* POSITIONAL: 8 matches */` |
| Monday | checkbox | disabled |  | `page.getByLabel("Monday", { exact: true })` |
| textbox:input@card | text | disabled |  | `page.locator("input:not([type=hidden])").nth(25) /* POSITIONAL: 45 matches */` |
| textbox:input@card#2 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(26) /* POSITIONAL: 45 matches */` |
| Tuesday | checkbox | disabled |  | `page.getByLabel("Tuesday", { exact: true })` |
| textbox:input@card#3 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(28) /* POSITIONAL: 45 matches */` |
| textbox:input@card#4 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(29) /* POSITIONAL: 45 matches */` |
| Wednesday | checkbox | disabled |  | `page.getByLabel("Wednesday", { exact: true })` |
| textbox:input@card#5 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(31) /* POSITIONAL: 45 matches */` |
| textbox:input@card#6 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(32) /* POSITIONAL: 45 matches */` |
| Thursday | checkbox | disabled |  | `page.getByLabel("Thursday", { exact: true })` |
| textbox:input@card#7 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(34) /* POSITIONAL: 45 matches */` |
| textbox:input@card#8 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(35) /* POSITIONAL: 45 matches */` |
| Friday | checkbox | disabled |  | `page.getByLabel("Friday", { exact: true })` |
| textbox:input@card#9 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(37) /* POSITIONAL: 45 matches */` |
| textbox:input@card#10 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(38) /* POSITIONAL: 45 matches */` |
| Saturday | checkbox | disabled |  | `page.getByLabel("Saturday", { exact: true })` |
| textbox:input@card#11 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(40) /* POSITIONAL: 45 matches */` |
| textbox:input@card#12 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(41) /* POSITIONAL: 45 matches */` |
| Sunday | checkbox | disabled |  | `page.getByLabel("Sunday", { exact: true })` |
| textbox:input@card#13 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(43) /* POSITIONAL: 45 matches */` |
| textbox:input@card#14 | text | disabled |  | `page.locator("input:not([type=hidden])").nth(44) /* POSITIONAL: 45 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| plus | button |  |  | `page.getByRole("button", { name: "plus" }).nth(0) /* POSITIONAL: 2 matches */` |
| plus | button |  |  | `page.getByRole("button", { name: "plus" }).nth(1) /* POSITIONAL: 2 matches */` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |
| Back | button |  |  | `page.getByRole("button", { name: "Back", exact: true })` |
| Next | button | primary |  | `page.getByRole("button", { name: "Next", exact: true })` |

## Tabs
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Sales | tab | disabled |  | `page.getByRole("tab", { name: "Sales", exact: true })` |
| After Sales | tab | disabled |  | `page.getByRole("tab", { name: "After Sales", exact: true })` |
| Service | tab |  |  | `page.getByRole("tab", { name: "Service", exact: true })` |
| Parts | tab | disabled |  | `page.getByRole("tab", { name: "Parts", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et&dr
- GET `/core/version/latest` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/identity/self/operations` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/organisations/steps` → 200
- GET `/core/common/state` → 200 ?fe
- GET `/dealer/weblinks` → 200
- GET `/core/common/countries` → 200
- GET `/dealer/contacts` → 200
- PUT `/core/organisations/steps` → 200 body{name,step,currentStep}
- GET `/core/organisations/informations` → 200
- GET `/dealer/common/contacts` → 200
- GET `/core/common/grouping` → 200 ?Type
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/timezones` → 200 ?fe
- GET `/core/common/postcode` → 200 ?stateId&fe
- GET `/core/common/suburb` → 200 ?pageSize&stateId

## Warnings
- unverified_interactive:27
