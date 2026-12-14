# WeCRM
- URL: `/marketing/campaign-gallery`
- Scanned: 2026-12-10T09:49:44.260Z · status: **partial** · verified locators: 18/39
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/dealer/appearance-setting`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/marketing/common/cg-mediums`, `/marketing/common/cg-categories`, `/marketing/common/cg-tags`, `/notification-hub/notifications/unread-count`, `/notification-hub/notifications/ws-ticket`, `/identity/users/%7Bid%7D/dealerships-v2`, `/marketing/campaign-galleries`, `/core/common/grouping`, `/marketing/common/banner-galleries`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Search | text | max=150 |  | `page.getByPlaceholder("Search", { exact: true })` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| Filters | button |  |  | `page.getByRole("button", { name: "filter Filters", exact: true })` |
| Share | button |  |  | `page.getByRole("button", { name: "share-alt Share", exact: true }).nth(0) /* POSITIONAL: 7 matches */` |
| Request | button |  |  | `page.getByRole("button", { name: "Request", exact: true }).nth(0) /* POSITIONAL: 7 matches */` |
| Multi Request | button |  |  | `page.getByRole("button", { name: "Multi Request", exact: true }).nth(0) /* POSITIONAL: 7 matches */` |
| Share | button |  |  | `page.getByRole("button", { name: "share-alt Share", exact: true }).nth(1) /* POSITIONAL: 7 matches */` |
| Request | button |  |  | `page.getByRole("button", { name: "Request", exact: true }).nth(1) /* POSITIONAL: 7 matches */` |
| Multi Request | button |  |  | `page.getByRole("button", { name: "Multi Request", exact: true }).nth(1) /* POSITIONAL: 7 matches */` |
| Share | button |  |  | `page.getByRole("button", { name: "share-alt Share", exact: true }).nth(2) /* POSITIONAL: 7 matches */` |
| Request | button |  |  | `page.getByRole("button", { name: "Request", exact: true }).nth(2) /* POSITIONAL: 7 matches */` |
| Multi Request | button |  |  | `page.getByRole("button", { name: "Multi Request", exact: true }).nth(2) /* POSITIONAL: 7 matches */` |
| Share | button |  |  | `page.getByRole("button", { name: "share-alt Share", exact: true }).nth(3) /* POSITIONAL: 7 matches */` |
| Request | button |  |  | `page.getByRole("button", { name: "Request", exact: true }).nth(3) /* POSITIONAL: 7 matches */` |
| Multi Request | button |  |  | `page.getByRole("button", { name: "Multi Request", exact: true }).nth(3) /* POSITIONAL: 7 matches */` |
| Share | button |  |  | `page.getByRole("button", { name: "share-alt Share", exact: true }).nth(4) /* POSITIONAL: 7 matches */` |
| Request | button |  |  | `page.getByRole("button", { name: "Request", exact: true }).nth(4) /* POSITIONAL: 7 matches */` |
| Multi Request | button |  |  | `page.getByRole("button", { name: "Multi Request", exact: true }).nth(4) /* POSITIONAL: 7 matches */` |
| Share | button |  |  | `page.getByRole("button", { name: "share-alt Share", exact: true }).nth(5) /* POSITIONAL: 7 matches */` |
| Request | button |  |  | `page.getByRole("button", { name: "Request", exact: true }).nth(5) /* POSITIONAL: 7 matches */` |
| Multi Request | button |  |  | `page.getByRole("button", { name: "Multi Request", exact: true }).nth(5) /* POSITIONAL: 7 matches */` |
| Share | button |  |  | `page.getByRole("button", { name: "share-alt Share", exact: true }).nth(6) /* POSITIONAL: 7 matches */` |
| Request | button |  |  | `page.getByRole("button", { name: "Request", exact: true }).nth(6) /* POSITIONAL: 7 matches */` |
| Multi Request | button |  |  | `page.getByRole("button", { name: "Multi Request", exact: true }).nth(6) /* POSITIONAL: 7 matches */` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- POST `/identity/activity` → 200
- GET `/identity/user-profile` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- GET `/marketing/common/cg-mediums` → 200
- GET `/marketing/common/cg-categories` → 200
- GET `/marketing/common/cg-tags` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/marketing/campaign-galleries` → 200 ?page&pageSize&fe&sort
- GET `/core/common/grouping` → 200 ?fe
- GET `/marketing/common/banner-galleries` → 200 ?fe

## Warnings
- opener_no_overlay:button:filters@card
- unverified_interactive:21
