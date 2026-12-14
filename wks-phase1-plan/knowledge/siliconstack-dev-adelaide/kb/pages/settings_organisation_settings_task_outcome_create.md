# Add Task Outcome
- URL: `/settings/organisation-settings/task-outcome/create`
- Scanned: 2026-12-10T10:39:45.934Z · status: **partial** · verified locators: 189/207
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/dealer/sms/unread-count`, `/identity/self/operations`, `/identity/users/%7Bid%7D/dealerships-v2`, `/notification-hub/notifications/unread-count`, `/task-management/common/task-types`, `/core/common/crc-dispositions`, `/task-management/common/task-statuses`, `/task-management/task-outcome`, `/notification-hub/notifications/ws-ticket`
- Headings: Add Task Outcome

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| Select Task Type | select | required |  options(9+): Online Service Booking, SMS, Email, CC Alert Follow-up, Service Satisfaction Score, Warranty Extension Program, Aria escalation, Back Order Parts, No Shows | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Task Outcome\"))").locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Select Task Type\"))")` |
| Select Task Status | select | required |  | `page.locator(".ant-modal-content:has(.ant-modal-title:text-is(\"Add Task Outcome\"))").locator(".ant-select:has(.ant-select-selection-placeholder:text-is(\"Select Task Status\"))")` |
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| zzzzz test | checkbox |  |  | `page.getByLabel("zzzzz test", { exact: true })` |
| Z Thai Test | checkbox |  |  | `page.getByLabel("Z Thai Test", { exact: true })` |
| Will Call Back | checkbox |  |  | `page.getByLabel("Will Call Back", { exact: true })` |
| wec-13819 vv | checkbox |  |  | `page.getByLabel("wec-13819 vv", { exact: true })` |
| Waiting On Dealership | checkbox |  |  | `page.getByLabel("Waiting On Dealership", { exact: true })` |
| Voicemail | checkbox |  |  | `page.getByLabel("Voicemail", { exact: true })` |
| Vi test Disposition Other | checkbox |  |  | `page.getByLabel("Vi test Disposition Other", { exact: true })` |
| Vehicle Not Eligible | checkbox |  |  | `page.getByLabel("Vehicle Not Eligible", { exact: true })` |
| Updated NSD (Greater than 12 weeks) | checkbox |  |  | `page.getByLabel("Updated NSD (Greater than 12 weeks)", { exact: true })` |
| Unreachable | checkbox |  |  | `page.getByLabel("Unreachable", { exact: true })` |
| thao test despostion | checkbox |  |  | `page.getByLabel("thao test despostion", { exact: true })` |
| thao test | checkbox |  |  | `page.getByLabel("thao test", { exact: true })` |
| TẾT NỀ 2 | checkbox |  |  | `page.getByLabel("TẾT NỀ 2", { exact: true })` |
| tết nè | checkbox |  |  | `page.getByLabel("tết nè", { exact: true })` |
| tét 29 | checkbox |  |  | `page.getByLabel("tét 29", { exact: true })` |
| tét 27 | checkbox |  |  | `page.getByLabel("tét 27", { exact: true })` |
| tét | checkbox |  |  | `page.getByLabel("tét", { exact: true })` |
| test-vvvvvv | checkbox |  |  | `page.getByLabel("test-vvvvvv", { exact: true })` |
| testing2035 | checkbox |  |  | `page.getByLabel("testing2035", { exact: true })` |
| Test unlimitedReschedules | checkbox |  |  | `page.getByLabel("Test unlimitedReschedules", { exact: true })` |
| test positive | checkbox |  |  | `page.getByLabel("test positive", { exact: true })` |
| test nè mệt quá :))))) | checkbox |  |  | `page.getByLabel("test nè mệt quá :)))))", { exact: true })` |
| test dv | checkbox |  |  | `page.getByLabel("test dv", { exact: true })` |
| Test booking services for Agent leader report ádasdasd | checkbox |  |  | `page.getByLabel("Test booking services for Agent leader report ádasdasd", { exact: true })` |
| test abc | checkbox |  |  | `page.getByLabel("test abc", { exact: true })` |
| test 9:54 | checkbox |  |  | `page.getByLabel("test 9:54", { exact: true })` |
| test 9 | checkbox |  |  | `page.getByLabel("test 9", { exact: true })` |
| test 8 | checkbox |  |  | `page.getByLabel("test 8", { exact: true })` |
| test 7 | checkbox |  |  | `page.getByLabel("test 7", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| test 7 | checkbox |  |  | `page.getByLabel("test 7", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| test 6 | checkbox |  |  | `page.getByLabel("test 6", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| test 6 | checkbox |  |  | `page.getByLabel("test 6", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| test 5 | checkbox |  |  | `page.getByLabel("test 5", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| test 5 | checkbox |  |  | `page.getByLabel("test 5", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| test 4 | checkbox |  |  | `page.getByLabel("test 4", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| test 4 | checkbox |  |  | `page.getByLabel("test 4", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| test 3 | checkbox |  |  | `page.getByLabel("test 3", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| test 3 | checkbox |  |  | `page.getByLabel("test 3", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| test 2999a | checkbox |  |  | `page.getByLabel("test 2999a", { exact: true })` |
| test 26 | checkbox |  |  | `page.getByLabel("test 26", { exact: true })` |
| test 25 | checkbox |  |  | `page.getByLabel("test 25", { exact: true })` |
| test 23 | checkbox |  |  | `page.getByLabel("test 23", { exact: true })` |
| test 22 | checkbox |  |  | `page.getByLabel("test 22", { exact: true })` |
| test 21 | checkbox |  |  | `page.getByLabel("test 21", { exact: true })` |
| test 20 | checkbox |  |  | `page.getByLabel("test 20", { exact: true })` |
| test 2 | checkbox |  |  | `page.getByLabel("test 2", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| test 2 | checkbox |  |  | `page.getByLabel("test 2", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| test 19 | checkbox |  |  | `page.getByLabel("test 19", { exact: true })` |
| test 18 | checkbox |  |  | `page.getByLabel("test 18", { exact: true })` |
| test 17 | checkbox |  |  | `page.getByLabel("test 17", { exact: true })` |
| test 16 | checkbox |  |  | `page.getByLabel("test 16", { exact: true })` |
| test 15 | checkbox |  |  | `page.getByLabel("test 15", { exact: true })` |
| test 14 | checkbox |  |  | `page.getByLabel("test 14", { exact: true })` |
| test 13 | checkbox |  |  | `page.getByLabel("test 13", { exact: true })` |
| test 12 | checkbox |  |  | `page.getByLabel("test 12", { exact: true })` |
| test 11 | checkbox |  |  | `page.getByLabel("test 11", { exact: true })` |
| test 10 | checkbox |  |  | `page.getByLabel("test 10", { exact: true })` |
| test 1 | checkbox |  |  | `page.getByLabel("test 1", { exact: true })` |
| Test 0603 | checkbox |  |  | `page.getByLabel("Test 0603", { exact: true })` |
| Test - Adish | checkbox |  |  | `page.getByLabel("Test - Adish", { exact: true })` |
| test | checkbox |  |  | `page.getByLabel("test", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| test | checkbox |  |  | `page.getByLabel("test", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| Tân Thành Đô | checkbox |  |  | `page.getByLabel("Tân Thành Đô", { exact: true })` |
| T?T N? | checkbox |  |  | `page.getByLabel("T?T N?", { exact: true })` |
| Sold vehicle/ not the owner | checkbox |  |  | `page.getByLabel("Sold vehicle/ not the owner", { exact: true })` |
| Servicing Elsewhere | checkbox |  |  | `page.getByLabel("Servicing Elsewhere", { exact: true })` |
| Servicing at another BMW dealer | checkbox |  |  | `page.getByLabel("Servicing at another BMW dealer", { exact: true })` |
| Servicing at an independent mechanic | checkbox |  |  | `page.getByLabel("Servicing at an independent mechanic", { exact: true })` |
| service1 | checkbox |  |  | `page.getByLabel("service1", { exact: true })` |
| Service Elsewhere | checkbox |  |  | `page.getByLabel("Service Elsewhere", { exact: true })` |
| Service booked | checkbox |  |  | `page.getByLabel("Service booked", { exact: true })` |
| Service Already Booked | checkbox |  |  | `page.getByLabel("Service Already Booked", { exact: true })` |
| Sent to Dealership to Book | checkbox |  |  | `page.getByLabel("Sent to Dealership to Book", { exact: true })` |
| scarlet master | checkbox |  |  | `page.getByLabel("scarlet master", { exact: true })` |
| Scarlet CRC dispositiion | checkbox |  |  | `page.getByLabel("Scarlet CRC dispositiion", { exact: true })` |
| scarlet | checkbox |  |  | `page.getByLabel("scarlet", { exact: true })` |
| Requested No Call Back | checkbox |  |  | `page.getByLabel("Requested No Call Back", { exact: true })` |
| Requested A Call Back (Within 12 weeks) | checkbox |  |  | `page.getByLabel("Requested A Call Back (Within 12 weeks)", { exact: true })` |
| Requested a call back | checkbox |  |  | `page.getByLabel("Requested a call back", { exact: true })` |
| Request Remove | checkbox |  |  | `page.getByLabel("Request Remove", { exact: true })` |
| Outcome scarlet | checkbox |  |  | `page.getByLabel("Outcome scarlet", { exact: true })` |
| Other | checkbox |  |  | `page.getByLabel("Other", { exact: true })` |
| Not Reachable | checkbox |  |  | `page.getByLabel("Not Reachable", { exact: true })` |
| Not interested | checkbox |  |  | `page.getByLabel("Not interested", { exact: true })` |
| Not Due | checkbox |  |  | `page.getByLabel("Not Due", { exact: true })` |
| Not Completely Satisfied | checkbox |  |  | `page.getByLabel("Not Completely Satisfied", { exact: true })` |
| No/Incorrect Contact Details | checkbox |  |  | `page.getByLabel("No/Incorrect Contact Details", { exact: true })` |
| No Interest | checkbox |  |  | `page.getByLabel("No Interest", { exact: true })` |
| No Answer/Left Message | checkbox |  |  | `page.getByLabel("No Answer/Left Message", { exact: true })` |
| No Action Required | checkbox |  |  | `page.getByLabel("No Action Required", { exact: true })` |
| Ninh Th? H? | checkbox |  |  | `page.getByLabel("Ninh Th? H?", { exact: true })` |
| ninh call | checkbox |  |  | `page.getByLabel("ninh call", { exact: true })` |
| ninh Test | checkbox |  |  | `page.getByLabel("ninh Test", { exact: true })` |
| Multiple Attempts Unsuccessful Multiple Attempts Unsuccessful | checkbox |  |  | `page.getByLabel("Multiple Attempts Unsuccessful Multiple Attempts Unsuccessful", { exact: true })` |
| Multiple Attempts Unsuccessful | checkbox |  |  | `page.getByLabel("Multiple Attempts Unsuccessful", { exact: true })` |
| Moved Interstate | checkbox |  |  | `page.getByLabel("Moved Interstate", { exact: true })` |
| master crc dis | checkbox |  |  | `page.getByLabel("master crc dis", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| master crc dis | checkbox |  |  | `page.getByLabel("master crc dis", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| ma test | checkbox |  |  | `page.getByLabel("ma test", { exact: true })` |
| ma ne | checkbox |  |  | `page.getByLabel("ma ne", { exact: true })` |
| Lost - Too Expensive | checkbox |  |  | `page.getByLabel("Lost - Too Expensive", { exact: true })` |
| Lost - Sold/Written Off/Traded In | checkbox |  |  | `page.getByLabel("Lost - Sold/Written Off/Traded In", { exact: true })` |
| Lost - Privacy Requested | checkbox |  |  | `page.getByLabel("Lost - Privacy Requested", { exact: true })` |
| Lost - Other Provider (Not due to Price or Location) | checkbox |  |  | `page.getByLabel("Lost - Other Provider (Not due to Price or Location)", { exact: true })` |
| Lost - Location Too Far (Within the Metro Area) | checkbox |  |  | `page.getByLabel("Lost - Location Too Far (Within the Metro Area)", { exact: true })` |
| Lost - Location Too Far (Moved Regional/Interstate) | checkbox |  |  | `page.getByLabel("Lost - Location Too Far (Moved Regional/Interstate)", { exact: true })` |
| Lost - Fleet/Wholesale/In-House Servicing | checkbox |  |  | `page.getByLabel("Lost - Fleet/Wholesale/In-House Servicing", { exact: true })` |
| Lost - Fleet/Whoesale/In-House Servicing | checkbox |  |  | `page.getByLabel("Lost - Fleet/Whoesale/In-House Servicing", { exact: true })` |
| Lost - Bad Customer Experience | checkbox |  |  | `page.getByLabel("Lost - Bad Customer Experience", { exact: true })` |
| Left voicemail/sent SMS | checkbox |  |  | `page.getByLabel("Left voicemail/sent SMS", { exact: true })` |
| Left voicemail | checkbox |  |  | `page.getByLabel("Left voicemail", { exact: true })` |
| Left Voice Message | checkbox |  |  | `page.getByLabel("Left Voice Message", { exact: true })` |
| Last Contact Attempt Made | checkbox |  |  | `page.getByLabel("Last Contact Attempt Made", { exact: true })` |
| It is a long established fact that a reader will be distracted by the readable content of a page when looking at iuts la | checkbox |  |  | `page.getByLabel("It is a long established fact that a reader will be distracted by the readable content of a page when looking at iuts layout. The point of using Lorem", { exact: true })` |
| Invalid Contact Info | checkbox |  |  | `page.getByLabel("Invalid Contact Info", { exact: true })` |
| Insufficient/ Incorrect Contact Details | checkbox |  |  | `page.getByLabel("Insufficient/ Incorrect Contact Details", { exact: true })` |
| Independent Repairer | checkbox |  |  | `page.getByLabel("Independent Repairer", { exact: true })` |
| Ignore Call (Must have Manager Approval) | checkbox |  |  | `page.getByLabel("Ignore Call (Must have Manager Approval)", { exact: true })` |
| Happy With Last Service | checkbox |  |  | `page.getByLabel("Happy With Last Service", { exact: true })` |
| Expired | checkbox |  |  | `page.getByLabel("Expired", { exact: true })` |
| DV DIsposition | checkbox |  |  | `page.getByLabel("DV DIsposition", { exact: true })` |
| Disposed | checkbox |  |  | `page.getByLabel("Disposed", { exact: true })` |
| Đại lý hổi quy Test | checkbox |  |  | `page.getByLabel("Đại lý hổi quy Test", { exact: true })` |
| Customer will Call In | checkbox |  |  | `page.getByLabel("Customer will Call In", { exact: true })` |
| Customer will call back to book | checkbox |  |  | `page.getByLabel("Customer will call back to book", { exact: true })` |
| Customer Call back | checkbox |  |  | `page.getByLabel("Customer Call back", { exact: true })` |
| Cuongtest1 | checkbox |  |  | `page.getByLabel("Cuongtest1", { exact: true })` |
| Cuong test not booking 1 | checkbox |  |  | `page.getByLabel("Cuong test not booking 1", { exact: true })` |
| Cuong test Conversion | checkbox |  |  | `page.getByLabel("Cuong test Conversion", { exact: true })` |
| Cuong test Contacted | checkbox |  |  | `page.getByLabel("Cuong test Contacted", { exact: true })` |
| Cuong test- complete | checkbox |  |  | `page.getByLabel("Cuong test- complete", { exact: true })` |
| Cuong test Booking Conversion | checkbox |  |  | `page.getByLabel("Cuong test Booking Conversion", { exact: true })` |
| Cuong test Booking | checkbox |  |  | `page.getByLabel("Cuong test Booking", { exact: true })` |
| Cuong test ALR no booking | checkbox |  |  | `page.getByLabel("Cuong test ALR no booking", { exact: true })` |
| Cuong test ALR booking | checkbox |  |  | `page.getByLabel("Cuong test ALR booking", { exact: true })` |
| Cuong test 1 | checkbox |  |  | `page.getByLabel("Cuong test 1", { exact: true })` |
| cuong test - unlimit reschedule | checkbox |  |  | `page.getByLabel("cuong test - unlimit reschedule", { exact: true })` |
| Cuong test - reschedule | checkbox |  |  | `page.getByLabel("Cuong test - reschedule", { exact: true })` |
| Convenience/ Location | checkbox |  |  | `page.getByLabel("Convenience/ Location", { exact: true })` |
| Completely Satisfied | checkbox |  |  | `page.getByLabel("Completely Satisfied", { exact: true })` |
| Change of Owner | checkbox |  |  | `page.getByLabel("Change of Owner", { exact: true })` |
| change of owner | checkbox |  |  | `page.getByLabel("change of owner", { exact: true })` |
| Change of owner | checkbox |  |  | `page.getByLabel("Change of owner", { exact: true })` |
| chang test ne | checkbox |  |  | `page.getByLabel("chang test ne", { exact: true })` |
| chang master dispositioni | checkbox |  |  | `page.getByLabel("chang master dispositioni", { exact: true })` |
| chang Disposition 611 | checkbox |  |  | `page.getByLabel("chang Disposition 611", { exact: true })` |
| chang Disposition | checkbox |  |  | `page.getByLabel("chang Disposition", { exact: true })` |
| chang chang | checkbox |  |  | `page.getByLabel("chang chang", { exact: true })` |
| chang 1111 | checkbox |  |  | `page.getByLabel("chang 1111", { exact: true })` |
| cha | checkbox |  |  | `page.getByLabel("cha", { exact: true })` |
| C Thai test | checkbox |  |  | `page.getByLabel("C Thai test", { exact: true })` |
| Booking Cancelled | checkbox |  |  | `page.getByLabel("Booking Cancelled", { exact: true })` |
| Booked Service | checkbox |  |  | `page.getByLabel("Booked Service", { exact: true })` |
| Booked Elsewhere | checkbox |  |  | `page.getByLabel("Booked Elsewhere", { exact: true })` |
| Booked | checkbox |  |  | `page.getByLabel("Booked", { exact: true })` |
| baotest2035new | checkbox |  |  | `page.getByLabel("baotest2035new", { exact: true })` |
| BaoTEST | checkbox |  |  | `page.getByLabel("BaoTEST", { exact: true })` |
| baoabcwec13819 | checkbox |  |  | `page.getByLabel("baoabcwec13819", { exact: true })` |
| Bad experience | checkbox |  |  | `page.getByLabel("Bad experience", { exact: true })` |
| bac test | checkbox |  |  | `page.getByLabel("bac test", { exact: true })` |
| Autocomplete - Expired | checkbox |  |  | `page.getByLabel("Autocomplete - Expired", { exact: true })` |
| Autocomplete - Customer Sold Vehicle | checkbox |  |  | `page.getByLabel("Autocomplete - Customer Sold Vehicle", { exact: true })` |
| Autocomplete - Booked Service | checkbox |  |  | `page.getByLabel("Autocomplete - Booked Service", { exact: true })` |
| Appointment Made | checkbox |  |  | `page.getByLabel("Appointment Made", { exact: true })` |
| Anh Test 1604 | checkbox |  |  | `page.getByLabel("Anh Test 1604", { exact: true })` |
| Alex tests - Unlimited Reschedule | checkbox |  |  | `page.getByLabel("Alex tests - Unlimited Reschedule", { exact: true })` |
| Alex tests - Limited Reschedule (Twice) | checkbox |  |  | `page.getByLabel("Alex tests - Limited Reschedule (Twice)", { exact: true })` |
| aadasda | checkbox |  |  | `page.getByLabel("aadasda", { exact: true })` |
| A Thai Test | checkbox |  |  | `page.getByLabel("A Thai Test", { exact: true })` |
| 6. Autocomplete - Service Booked | checkbox |  |  | `page.getByLabel("6. Autocomplete - Service Booked", { exact: true })` |
| 6. Autocomplete - SaD Changed | checkbox |  |  | `page.getByLabel("6. Autocomplete - SaD Changed", { exact: true })` |
| 6. Autocomplete - Opt Out | checkbox |  |  | `page.getByLabel("6. Autocomplete - Opt Out", { exact: true })` |
| 4. Thai test 4 | checkbox |  |  | `page.getByLabel("4. Thai test 4", { exact: true })` |
| 4. Lost - Privacy Requested | checkbox |  |  | `page.getByLabel("4. Lost - Privacy Requested", { exact: true })` |
| 3. Thai test 3 | checkbox |  |  | `page.getByLabel("3. Thai test 3", { exact: true })` |
| 2. Thai Test | checkbox |  |  | `page.getByLabel("2. Thai Test", { exact: true })` |
| 1. Service Booked | checkbox |  |  | `page.getByLabel("1. Service Booked", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Add Task Outcome | button | primary |  | `page.getByRole("button", { name: "Add Task Outcome", exact: true })` |
| Online Service Booking 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 | button |  |  | `page.getByRole("button", { name: "right Online Service Booking 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9", exact: true })` |
| SMS 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7  | button |  |  | `page.getByRole("button", { name: "SMS 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 " })` |
| Email 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6  | button |  |  | `page.getByRole("button", { name: "Email 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 " })` |
| CC Alert Follow-up 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 | button |  |  | `page.getByRole("button", { name: "right CC Alert Follow-up 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9", exact: true })` |
| Service Satisfaction Score 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 | button |  |  | `page.getByRole("button", { name: "right Service Satisfaction Score 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9", exact: true })` |
| Outbound Calls 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 | button |  |  | `page.getByRole("button", { name: "right Outbound Calls 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9", exact: true })` |
| Close | button |  |  | `page.locator("[aria-label=\"Close\"]")` |
| Cancel | button |  |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Add | button | primary |  | `page.getByRole("button", { name: "Add", exact: true })` |

## Transitions
- Add Task Outcome → `/settings/organisation-settings/task-outcome/create`

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/identity/self/operations` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/task-management/common/task-types` → 200
- GET `/core/common/crc-dispositions` → 200
- GET `/task-management/common/task-statuses` → 200
- GET `/task-management/task-outcome` → 200 ?page&pageSize
- GET `/notification-hub/notifications/ws-ticket` → 200

## Warnings
- select_probe_failed:combobox:select_task_status@dialog:Add_Task_Outcome
- unverified_interactive:18
