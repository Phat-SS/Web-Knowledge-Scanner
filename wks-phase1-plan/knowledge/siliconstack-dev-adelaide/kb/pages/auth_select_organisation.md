# WeCRM
- URL: `/auth/select-organisation`
- Scanned: 2026-12-10T09:41:22.917Z · status: **ok** · verified locators: 3/3
- Wait for: `.ant-spin-spinning` detached and GET `/core/user-preset`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| combobox:div@form | select |  |  | `page.locator(".ant-select")` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| left | button |  |  | `page.getByRole("button", { name: "left" })` |
| Next | button | primary |  | `page.getByRole("button", { name: "Next", exact: true })` |

## API calls observed
- GET `/core/user-preset` → 200 ?type
- PUT `/core/user-preset` → 200 body{type,preset}
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&ep.form_id&ep.form_destination&epn.form_length&ep.first_field_id&ep.first_field_name&ep.first_field_type&epn.first_field_position&_et&tfd
