# Web Knowledge Scanner Phase 1 — nhật ký kiểm chứng

## M0

Node 22.16.0, npm 11.8.0. Install, lint, typecheck, build và 5 unit tests exit 0. Kiểm tra đủ 8 YAML mẫu. Review phát hiện generator bỏ properties khi có conditional allOf và sửa phần sinh type. Ajv vẫn kiểm tra schema gốc. Xem ADR.md.

## M1

Lint, typecheck, 5 unit tests và 1 Chromium E2E exit 0. E2E mô phỏng người nhập trong browser headed, xác minh auto-login, restart, hết hạn, clear, 403, lock và opener. Fixture ban đầu có success marker rỗng vô hình, đã sửa marker và chạy lại. Chưa dùng tài khoản thật.

## M2

Lint, typecheck, 5 unit tests và 2 Chromium E2E exit 0. Hai URL, 9/9 test ID gold tìm thấy có preferred locator, gồm iframe và open shadow. Duplicate trả AMBIGUOUS. Review sửa default option vượt schema. Audit fixture ghi 0 mutation.

## M3

Lint, typecheck, 5 unit và 3 Chromium E2E exit 0. Năm action được duyệt tạo 5 edge quan sát và 6 state trên fixture. Popup có opener đúng, filter hiện dialog, portal hiện listbox, pagination thay đổi trạng thái và fingerprint của tab cha được giữ nguyên. Audit 0 mutation. Review bổ sung kiểm tra kiểu DOM ở extractor portal.

## M4

Lint, typecheck, 6 unit/integration tests và 4 Chromium E2E exit 0. Đã mở lại SQLite, resume sau cancel, giữ intent chưa rõ kết quả, đối chiếu hai lần scan và thay đổi một control. Test xác minh checksum hỏng bị từ chối, publish sai reference không đổi current. Journal dùng SQLite transaction cho mỗi checkpoint.

## M5

Lint, typecheck, build, 6 unit/integration và test Chromium T14 exit 0. CLI đăng nhập fixture, SDK scan và resolve lại control, MCP stdio trả đúng elementId/report như SDK. CLI validate KB mẫu exit 0. MCP Inspector CLI 0.17.2 tools/list trả đủ 12 tool, exit 0 khi dùng host config JSON riêng. Tăng timeout test filesystem lên 30s sau một lần timeout 5s khi npm cài Inspector.

## M6

Release gate trên fixture đã đạt. Bản sao source sạch trên Windows chạy npm ci, lint, typecheck, build, 8 unit/integration và 14 Chromium E2E, tất cả exit 0. CLI validate 2 bundle và MCP Inspector tools/list 12 tool exit 0. Chưa chạy pilot staging.


### Bằng chứng release ngày 08/12/2026

Môi trường Windows, Node 22.16.0, npm 11.8.0 và Chromium 145.0.7632.6 qua Playwright 1.58.2. Workspace đầu vào chưa có Git. Dùng thư mục tạm sạch để cài lockfile và chạy release gate. Kiểm tra SHA-256 cho 60 file source, test, schema, config và dependency trùng với workspace bàn giao. Git repo tạm chỉ dùng kiểm chứng ignore. Node báo node:sqlite ở trạng thái experimental trên bản Node này.

- [Lệnh và exit code](evidence/commands.txt), [unit/integration](evidence/test.log), [Chromium E2E](evidence/e2e.log), [MCP Inspector](evidence/inspector.log), [audit runtime](evidence/audit-runtime.log), [kiểm tra dữ liệu riêng](evidence/privacy.txt).
- Trên benchmark gold, 5 control ở 2 state tạo 10 trường hợp đối chứng, gồm cả control đang ẩn. Đã tìm 10/10 và cả 10 có preferred locator. Đã đối chiếu độc lập 28/28 candidate VERIFIED với đúng node, khám phá 2/2 state được duyệt. Kiểm tra popup riêng cho 4/4 cặp trigger–destination, gồm popup trễ và hai popup cùng trigger. Server audit ghi 0 mutation trái phép.
- Thời gian capture p50/p95 là 225/367 ms với 2 mẫu state. Tổng thời gian benchmark gồm crawl và xác minh độc lập là 2,031 giây. Peak RSS của Node test process là 162248 KiB, bao gồm test harness. Báo cáo gold ghi 1 URL đã thăm, 1 action được duyệt và 7 action bị chặn theo state. Đây là một lần đo, chưa có baseline staging.
- Review phát hiện Chromium bỏ session cookie khi đóng persistent profile. Đã khôi phục session cookie từ file private và kiểm tra lại sau restart. Đã kiểm tra route chỉ đổi hash, giữ pointer cũ khi thao tác thay thế cuối bị gián đoạn, và resume sau khi kill tiến trình ngay sau action. Audit runtime phát hiện 4 advisory trên dependency ban đầu. Sau khi cập nhật lockfile, npm audit --omit=dev báo 0.
- Kết quả xuất thật nằm tại [index của revision fixture](knowledge/fixture/runs/gold-8d5ee6b6-b699-4db1-9a8a-d4c254e8f982/index.yaml). Đã chạy lại validate qua current sau khi chép về workspace. Search theo tên Expand trả ambiguous với 2 kết quả tương ứng 2 state.

### Đối chiếu ma trận acceptance

| ID | Kết quả fixture | Test trong tests/ |
|---|---|---|
| T01 | Manual headed có driver mô phỏng người nhập, auto, restart cả storage state và persistent profile, sessionStorage theo key | auth.e2e, components.e2e |
| T02 | MFA dừng sau 1 submit, session hết hạn, 401, 403 | navigation.e2e, auth.e2e |
| T03 | Seed, link, hash SPA, query semantic, loại URL ngoài policy và dedup | navigation.e2e, discovery.e2e, policy |
| T04 | target blank, window.open, hai popup và popup trễ gắn đúng trigger | hardening.e2e, explore.e2e |
| T05 | Modal lồng trong drawer, đổi tab, replay và fingerprint parent | hardening.e2e, explore.e2e |
| T06 | Select native, portal, tải option từ endpoint fixture đã duyệt, danh sách ảo thay option sau scroll, báo partial phần chưa quan sát | components.e2e, explore.e2e, remote.e2e |
| T07 | Header và row template, bind khóa thật, đổi thứ tự, bảng rỗng, grid ảo hiện 1 dòng với aria-rowcount 201, giới hạn pagination | components.e2e, explore.e2e, remote.e2e |
| T08 | Duplicate, unstable ID, hidden, disabled, open và closed shadow | discovery.e2e, components.e2e, hardening.e2e |
| T09 | Hai cấp iframe, cross-origin được phép, origin bị chặn, frame bị tháo | hardening.e2e, discovery.e2e |
| T10 | Audit GET/POST, Add New theo default deny, external redirect bị chặn trước request đích | hardening.e2e, explore.e2e |
| T11 | DOM không điều khiển policy, canary không lọt output/log, YAML tag/alias/duplicate key và path/junction bị từ chối | config, knowledge, publication, hardening.e2e, crash.e2e |
| T12 | Cancel, kill tiến trình CLI sau action, resume cùng run, server nhận đúng một lần | crash.e2e, resume.e2e |
| T13 | Invalid reference/checksum, publish gián đoạn ở bước thay pointer, giữ snapshot cũ, giữ state chưa thấy | knowledge, publication, resume.e2e |
| T14 | CLI/SDK/MCP dùng cùng result, lock từ chối owner thứ hai, protocol stdio hợp lệ | interfaces.e2e, auth.e2e, Inspector CLI |
| T15 | Polling, busy marker, frame/tab đóng, timeout hữu hạn | hardening.e2e, components.e2e |
| T16 | Scan lặp giữ ID, đổi một control cho diff, không nhân đôi state | resume.e2e |

### Phạm vi bàn giao

Source thực thi nằm trong src/, test và web fixture trong tests/, package và lockfile ở cùng cấp README. Các schema và YAML mẫu ban đầu được giữ làm contract. Phiên bản triển khai lưu trong package-lock.json.

Pilot staging còn chờ URL, role, marker xác nhận đăng nhập, các route và action được chủ ứng dụng duyệt. Chưa đo coverage trên ứng dụng thật. CDP attach, screenshot và AI enrichment là tùy chọn chưa bật. Closed shadow, canvas và phần danh sách ảo chưa render được ghi limitation. Ưu tiên giữ riêng dữ liệu nghiệp vụ khiến option lạ có thể chỉ còn số lượng và coverage partial. Cần cấu hình check marker phù hợp mọi page đã xác thực. Network policy cần owner xác nhận tính read-only của endpoint trước khi cho phép.

Hai thư mục wks-release-* do tác vụ tạo trong TEMP còn trên máy. Chính sách của môi trường chặn lệnh dọn đệ quy sau khi bằng chứng đã được sao chép về workspace.

## Pilot CRM-Dev — Adelaide Mini Garage, 08/12/2026

Dashboard thực tế là /dashboard?view=lms. Sau khi người dùng đăng nhập và chọn tổ chức, scanner lưu session vào vùng private, đóng browser rồi mở context mới từ storage state. Đã xác minh marker Dashboard duy nhất, URL và tên tổ chức trên trang mới. Theo yêu cầu của người dùng, tài nguyên và API chạy theo luồng mạng của browser trong phiên pilot. Các lần chạy CLI sau dùng policy trong YAML.

Run 190ffef9-95a4-496c-beaa-9011da8e7536 scan passive 1 URL, 1 state và ghi 57 element. Có 22 element có preferred locator, tổng 26 candidate VERIFIED. Không thực hiện UI action, không crawl link. Capture mất 2283 ms. Report partial do custom element không quan sát được bên trong, node không phân biệt được, canvas và danh sách option chưa đầy đủ. CLI validate trên knowledge/siliconstack-stg-adelaide-pilot/current trả valid, exit 0.

### Khám phá các trang nội bộ CRM-Dev

Run a1296530-1711-4a78-b168-e11e6ce0a020 đã dùng lại session Adelaide Mini Garage. Từ Dashboard, scanner điều hướng qua menu trái được duyệt và các liên kết trong trang. Lượt này quan sát 76 trang, 3.495 element, 1.826 element có preferred locator và 2.244 locator VERIFIED. Có 29 lần click điều hướng menu và 0 thao tác nghiệp vụ do scanner thực hiện. Hàng đợi theo phạm vi pilot còn 0 mục.

KB giữ cả state Dashboard từ lần trước, tổng 76 trang, 77 state, 3.552 element và 2.270 locator VERIFIED. Đã đối chiếu theo stateId với journal và chạy CLI validate current, exit 0. Hai URL chưa capture và các trang cần kiểm tra lại được ghi trong [báo cáo từng trang](knowledge/siliconstack-stg-adelaide-pilot/reports/a1296530-1711-4a78-b168-e11e6ce0a020.yaml). Context mới sau lượt scan đã bị chuyển tới /auth/login. Cần đăng nhập lại trước lần quét tiếp theo.

### Quét bổ sung Quick Campaign Setup và List Builder Components

Sau khi đăng nhập thủ công, scanner mở một context Chromium mới bằng session đã lưu và xác minh marker Adelaide Mini Garage trên Dashboard. Run fde7878c-29ca-485b-81d1-29c3d848cf94 quét thụ động 2/2 trang, không thực hiện thao tác nghiệp vụ. Hai trang có nhiều vùng main. Lượt quét xác minh nội dung trong vùng đang hiển thị, dùng marker form đăng nhập để phân biệt nút Continue của Quick Campaign Setup và chấp nhận giá trị preset=0 mà List Builder tự thêm vào URL trong lượt pilot này.

| Trang | Element | Element có preferred locator | Locator VERIFIED |
| --- | ---: | ---: | ---: |
| /marketing/setup-campaign-quick | 50 | 28 | 35 |
| /settings/global-settings/list-builder-components?preset=0 | 46 | 26 | 30 |
| Tổng lượt quét | 96 | 54 | 65 |

KB hiện tại có 78 trang, 79 state, 3.648 element và 2.335 locator VERIFIED. CLI validate trên current trả valid với đúng run ID và exit 0. CLI report ghi nhận 0 lỗi điều hướng và trạng thái partial. Một số node không phân biệt được, custom element chưa quan sát được bên trong, dropdown chưa liệt kê hết tùy chọn và iframe ở List Builder chưa xác minh được. [Báo cáo từng trang](knowledge/siliconstack-stg-adelaide-pilot/reports/fde7878c-29ca-485b-81d1-29c3d848cf94.yaml)

### Xác minh dropdown và iframe trên hai trang pilot

Dùng lại session Adelaide Mini Garage. Trên Quick Campaign Setup, mở và đóng Campaign Type, Campaign Categories, Grouping và Tags. DOM hiển thị lần lượt 2, 7, 10 và 10 tùy chọn. Xác minh thêm 7 locator phân biệt, gồm hai tùy chọn Sales và Service. Với 27 tùy chọn động còn lại, chỉ lưu số lượng và trạng thái đã quan sát để tránh lưu nhãn do tenant quản lý.

Trên List Builder, mở và đóng đủ 9 menu preset. Mỗi menu hiển thị Rename và Delete. Chỉ quan sát hai mục này. Xác minh thêm 6 locator phân biệt, gồm 2 locator iframe trên trang cha. Một iframe reCAPTCHA thuộc origin ngoài, một iframe ẩn để trống có 0 control. Locator cho nút preset áp dụng khi menu đang mở.

So với lượt passive fde7878c-29ca-485b-81d1-29c3d848cf94, KB có thêm 13 locator phân biệt trên 2 trang. Đối chiếu theo trang, phạm vi và selector từ hai revision. Run 885dd07e-a681-440b-887c-d1591864f8f3 đã qua CLI validate, exit 0. [Báo cáo locator và danh sách element thiếu theo state](knowledge/siliconstack-stg-adelaide-pilot/reports/885dd07e-a681-440b-887c-d1591864f8f3.yaml).

### Xác minh lại 42 element ở trạng thái đóng

Run fb18e610-93a9-4da2-9609-1ea6c200c88a đã dùng session Adelaide Mini Garage để kiểm tra 22 element Quick Campaign Setup và 20 element List Builder. Xác minh thêm lần lượt 5 và 8 locator ở trạng thái đóng. Trong 29 element còn lại, 20 elementId tương ứng nhiều node, 9 elementId chưa có selector duy nhất trong tập đã thử. CLI validate current trả valid. [Báo cáo theo elementId](knowledge/siliconstack-stg-adelaide-pilot/reports/fb18e610-93a9-4da2-9609-1ea6c200c88a.yaml). Phiên bị chuyển về đăng nhập khi thử tiếp. Journal có 40 URL cần đối chiếu, gồm neo, biến thể URL và trang chi tiết.

### Đối chiếu 29 element và mở rộng từ 40 URL CRM-Dev

Sau khi xác minh lại phiên Adelaide Mini Garage, lượt 702a0582-c117-42c1-ba83-4550b4665cfe xác minh thêm 6/17 element Quick Campaign Setup và 3/12 element List Builder ở trạng thái đóng. Cả 20 mục còn lại gộp nhiều node vào cùng định danh. Đối chiếu 40 URL gồm 19 URL bản ghi, 17 liên kết neo, 3 route và một biến thể preset. Kiểm tra theo một bản ghi đại diện mỗi mẫu route. Hai route Settings chuyển tới trang đã có trong KB. KB tăng 11 trang hoặc mẫu trang, tổng 89 trang, 100 state, 3.895 lần ghi nhận element và 2.543 lần xác minh locator. CLI validate current trả valid với run fcb95bba-92ab-4c2b-aaf0-b07075ace4c2. Hàng đợi của lượt này còn 0. Phạm vi các trang bản ghi chỉ bao gồm cấu trúc quan sát được. [Báo cáo từng element và URL](knowledge/siliconstack-stg-adelaide-pilot/reports/d04552a6-14f4-4656-a8c3-41bce41ffc97-coverage.yaml).

### CRM-Dev — tách node trùng và kiểm kê trang bản ghi

Đã chỉnh environment và output local sang CRM-Dev. Bản KB theo nhãn cũ được giữ làm mốc đối chiếu. Scanner giữ định danh cũ cho nhóm chỉ có một node, tách từng node trong nhóm trùng và lưu legacyElementKey. Khi thiếu locator duy nhất, định danh chỉ có ý nghĩa trong snapshot. Test hồi quy xác nhận hai nút giống nhau có hai ID và không bị gán locator VERIFIED.

Ba lượt quét bằng session Adelaide Mini Garage ghi nhận 187 locator mới sau khi khử trùng theo trang và phạm vi. Có 151 locator mới trên 19 URL bản ghi thuộc 10 mẫu, 36 trên hai trang mục tiêu. Trong lần quan sát cuối, 20 nhóm cũ tương ứng 143 node, 30 node có locator đã xác minh. KB có 89 trang/mẫu và 123 trạng thái. CLI validate trả valid. Build, lint, typecheck, 8 unit test và 14 E2E đều qua. [Báo cáo kiểm chứng](knowledge/siliconstack-dev-adelaide-pilot/reports/287944c3-2f76-4a48-bdc4-646080fe37b5-coverage.yaml).

### CRM-Dev — kiểm tra 113 node và mở rộng trạng thái

Session Adelaide Mini Garage được xác minh trên Dashboard sau khi đăng nhập lại. Thêm cách tạo locator dựa trên container có test ID, landmark và class của thành phần giao diện. Đã xác minh 155 locator mới theo trang và phạm vi. Trong 20 nhóm mục tiêu có 75/143 node có locator, so với 30/143 ở mốc trước. Có 8/9 nhóm ưu tiên đã có locator. KB có 91 trang/biến thể URL và 134 trạng thái. Báo cáo riêng các lần chuyển trạng thái chưa đủ bằng chứng. Build, lint, typecheck, 8 unit test, 14 E2E và CLI validate đã qua. [Báo cáo chi tiết](knowledge/siliconstack-dev-adelaide-pilot/reports/8717e761-bbd8-433d-93f7-32b1b3c6ff8a-coverage.yaml).

### CRM-Dev — 9 icon preset, Collapse All, Call Centre và Dashboard

Session Adelaide Mini Garage dùng lại thành công. So với revision 8717e761-bbd8-433d-93f7-32b1b3c6ff8a, KB có thêm 147 locator phân biệt, gồm 70 Dashboard, 66 Call Centre, 6 Quick Campaign Setup và 5 List Builder. Trong 20 nhóm cũ, 81/142 node có locator trực tiếp, trước đó 75/143. Một node ảnh Quick Campaign Setup không xuất hiện lại. Trong 61 node chưa có locator trực tiếp, 9 icon preset đã khớp duy nhất và đúng node khi truyền tên preset, được lưu dưới dạng bằng chứng tham số hóa, không lưu tên thực.

Sau khi mở rộng cây, Collapse All đưa số treeitem hiển thị từ 290 về 18, bằng ban đầu. Call Centre đã xác nhận Overall và Completed Calls. Dashboard đã xác nhận Lead Overall Report, Lead Allocation và KPI leaderboard. KB có 93 trang/biến thể URL và 143 state; CLI validate current trả valid, exit 0. [Báo cáo theo nhóm và trạng thái](knowledge/siliconstack-dev-adelaide-pilot/reports/5a62dfe8-5060-4526-b8b2-0e132e01a39d-coverage.yaml).

### CRM-Dev — kiểm tra tiếp các node còn thiếu

Run 4d44f27c-3c7d-4271-92d6-f7a5ed2d0711 thêm 3 locator trực tiếp phân biệt so với 5a62dfe8-5060-4526-b8b2-0e132e01a39d. Đã quan sát lại đủ 143 node; 82 node có locator trực tiếp, 18 node khớp đúng bằng tham số tên preset (9 nút và 9 icon), còn 43. CLI validate current trả valid. CRM yêu cầu đăng nhập lại trước khi quét thêm tab. [Báo cáo đối chiếu](knowledge/siliconstack-dev-adelaide-pilot/reports/4d44f27c-3c7d-4271-92d6-f7a5ed2d0711-followup.yaml).

### CRM-Dev — xác minh 43 node và tab còn thiếu

So với 4d44f27c-3c7d-4271-92d6-f7a5ed2d0711, KB thêm 117 locator trực tiếp phân biệt. Đã quan sát 142 node thuộc 20 nhóm mục tiêu, 81 có locator trực tiếp, 48 cần tham số đã kiểm tra trên DOM và 13 chưa xác minh được. Task Management đã kiểm tra Task List, List, Board; Setup Campaign đã kiểm tra Email; Organisation Setup Wizard đã kiểm tra Service. Không ghi giá trị tham số riêng của tổ chức. KB qua CLI validate. [Báo cáo chi tiết](knowledge/siliconstack-dev-adelaide-pilot/reports/77ade028-901e-4453-9850-9c3d3a8fd351-followup.yaml).

### CRM-Dev — nâng cấp core extractor/verifier, quét lại toàn bộ KB và ghi nhận transitions (09/12/2026)

Nâng cấp trực tiếp trong `src/extract.ts` và `src/capture.ts`: bổ sung trích xuất nhãn cho các control ARIA không dùng thẻ native (`tab`, `menuitem`, `treeitem`, `switch`, `checkbox`, `radio`), tính `ariaName` cho nút kèm icon con, loại bỏ candidate `role` không hợp lệ cho thẻ HTML thuần (`li`, `div`, `span`...), bổ sung xác minh `VERIFIED` cho `[title]`, `svg[data-icon]`, `:has(:text-is(...))` và nhãn `.ant-form-item`, đồng thời chờ `.ant-spin-spinning` trong `ready()`. Bổ sung E2E test trong `tests/components.e2e.test.ts`; toàn bộ `typecheck`, `lint`, `build`, 8 unit test và 15 Chromium E2E test (gold benchmark `30/30` VERIFIED) đều exit 0.

Run `0f57056d-3c92-4fb9-aeb4-a50b4efcd4c7` dùng lại phiên Adelaide Mini Garage, quét lại **70/76 trang** mục tiêu theo flow an toàn (0 thao tác nghiệp vụ), tự động khám phá các tab chỉ-đọc và xuất bản định kỳ qua checkpoint. So với mốc trước (`46a4cc79-edce-4e29-9cd7-e9b2bae5dc4d`):
- Tổng KB: **94 trang**, **231 state** (+77), **19.316 bản ghi element** (+7.940).
- Trên state mới nhất của 94 trang: element `VERIFIED` tăng từ **2.425/5.658 (43%)** lên **4.753/9.034 (53%)**; riêng **interactive controls** (`button`, `link`, `tab`, `menuitem`, `textbox`, `searchbox`, `combobox`, `listbox`, `checkbox`, `switch`, `radio`) tăng từ **457/1.175 (39%)** lên **1.683/2.333 (72%)**; tab có tên và `VERIFIED` tăng từ **9/41** lên **31/43**.
- Toàn bộ **3 trang thiếu nội dung** trước đó đã được capture đầy đủ (`0` trang `< 20` element): `/setup-wizard/information` (3 → 267 elements, 118 VERIFIED), `/dealers-crc-dispositions` (8 → 86 elements, 59 VERIFIED), `/task-outcome` (8 → 72 elements, 43 VERIFIED).
- `transitions.yaml` ghi nhận **7 observed transitions** thực tế (4 navigation + 3 SPA state_change trên Dashboard, Call Centre Manage Reps, Task Management, Teleservice Ticket Review), so với 0 trước đó.
- 6 trang bị timeout/redirect trong lượt này (`/automations/touchpoints`, `/call-centre`, `/marketing/campaign-gallery`, `/marketing/templates`, `/review-management/start-connecting`, `/settings/global-settings/vehicles`) được tách vào script `.wks/pilot-finish-gaps.mjs`; phiên hết hạn (`AUTH_REQUIRED`) ngay trước lượt bổ sung và có thể chạy nối tiếp sau khi đăng nhập lại.
- CLI `validate` trên `knowledge/siliconstack-dev-adelaide-pilot/current` trả `valid` (`0f57056d-3c92-4fb9-aeb4-a50b4efcd4c7`), exit 0. Giao diện tra cứu offline `tra-cuu.html` đã được nâng cấp (thống kê % VERIFIED từng trang, bộ lọc Interactive/Verified/Unverified, bảng transitions nhảy state, snippet Playwright copy-sẵn) và qua kiểm chứng trình duyệt (`UI_OK`). [Báo cáo lượt quét](knowledge/siliconstack-dev-adelaide-pilot/reports/0f57056d-3c92-4fb9-aeb4-a50b4efcd4c7-fullscan.yaml).

### CRM-Dev — 13 node, ảnh Quick Campaign Setup và tab Setup Wizard

Đối chiếu với 77ade028-901e-4453-9850-9c3d3a8fd351: 34 locator trực tiếp mới; còn 0 node chưa có locator. Nhóm ảnh biến động trên Quick Campaign Setup có 3 node ở lần đo lại. Sales, After Sales và Parts có locator duy nhất, aria-disabled=true, aria-selected=false. Chỉ kiểm chứng được nhãn tab. Bản KB hiện hành qua CLI validate, exit 0. [Chi tiết](knowledge/siliconstack-dev-adelaide-pilot/reports/46a4cc79-edce-4e29-9cd7-e9b2bae5dc4d-followup.yaml).

### CRM-Dev — hoàn tất lượt quét bổ sung ngày 09/12/2026

Sau khi xác minh lại phiên Adelaide Mini Garage, scanner ghi nhận 11/11 URL ở chế độ chỉ đọc, 0 thao tác và 0 lỗi. Lượt này bao phủ 6 trang còn thiếu (Touchpoints, Call Centre, Campaign Gallery, Templates, Review Management tại /review-management/start-connecting và Vehicles) cùng 5 biến thể tab. Bản hiện hành có 94 trang, 242 trạng thái, 20.385 bản ghi element và 7 chuyển trạng thái đã quan sát. CLI validate trả valid cho run f1f56756-6a99-4f1b-ac80-0dcedd6f99b6. Giao diện tra cứu offline đã cập nhật và qua kiểm tra UI_OK. Trên trạng thái mới nhất của mỗi trang, 4.944/9.148 element có locator VERIFIED (54%). Báo cáo vẫn ghi partial do các giới hạn quan sát, gồm iframe, custom element, canvas, node khó phân biệt và tùy chọn động. [Kết quả từng URL](knowledge/siliconstack-dev-adelaide-pilot/reports/f1f56756-6a99-4f1b-ac80-0dcedd6f99b6-gaps.yaml).

### CRM-Dev — xác minh locator còn thiếu trên 94 trang, checkpoint 21 trang

Đã quét lại và xuất bản 21 trang, ghi nhận 115 locator mới khi đối chiếu theo trang, phạm vi và selector với trạng thái mới nhất của run f1f56756-6a99-4f1b-ac80-0dcedd6f99b6. Trong 2.321 element của lượt này, 1.401 có locator VERIFIED. Trên trạng thái mới nhất của toàn bộ 94 trang, 5.056/9.146 element có locator VERIFIED, so với 4.944/9.148 trước đó. Bản KB có 263 state. CLI validate trả valid cho run 07bfca5b-61ec-4a06-a94b-1a1bcf2cbf52 và giao diện tra cứu qua UI_OK.

Scanner đã bổ sung thử selector cấu trúc và xác minh trong phạm vi phần tử cha có locator đã kiểm chứng. Test Chromium kiểm tra riêng hai icon giống nhau nằm trong hai menu item. Build, typecheck, lint, 8 unit test và 15 Chromium E2E test đã qua. Lượt quét mở rộng đang chờ xác minh lại phiên Adelaide Mini Garage. [Kết quả theo trang](knowledge/siliconstack-dev-adelaide-pilot/reports/07bfca5b-61ec-4a06-a94b-1a1bcf2cbf52-locator-checkpoint.yaml).
