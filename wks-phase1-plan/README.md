# Web Knowledge Scanner (WKS) — Phase 1

**Mục tiêu:** scan ứng dụng web đã login, khám phá URL/state có thể truy cập an toàn, lưu Knowledge Base YAML chuẩn cho bot và code. Package TypeScript nằm ở src/, các gate đã chạy và giới hạn nằm ở progress.md.

## Crawler tự đăng nhập lại và sinh KB cho AI viết test

Xem [crawler/README.md](crawler/README.md) và [đánh giá mức sẵn sàng](docs/07_READINESS_ASSESSMENT.md). Chạy `./crawler/Invoke-Crawl.ps1` từ thư mục này.

## Chạy scanner

Dùng Node 22.16 trở lên. Tạo config/scanner.local.yaml từ config/scanner.example.yaml. Điền origin, route, seed, scope tài khoản và các marker của ứng dụng. Đặt followDiscoveredRoutes và exploreActions theo phạm vi được duyệt. Thực hiện các lệnh từ thư mục chứa package.json.
```bash
npm ci
npx playwright install chromium
npm run build
node dist/cli/main.js auth login --config config/scanner.local.yaml --mode manual
node dist/cli/main.js auth verify --config config/scanner.local.yaml
node dist/cli/main.js scan --config config/scanner.local.yaml
node dist/cli/main.js report --config config/scanner.local.yaml --run <run-id>
node dist/cli/main.js validate --knowledge knowledge/current
```

## Knowledge Base Adelaide trên Dev

Tra cứu [locator Playwright cho Super Admin](knowledge/siliconstack-dev-adelaide/super-admin/automation.html) và [hướng dẫn dùng dữ liệu automation](knowledge/siliconstack-dev-adelaide/super-admin/AUTOMATION.md). [Chỉ mục JSON](knowledge/siliconstack-dev-adelaide/super-admin/automation-index.json) ghi rõ URL đã quan sát, chuyển hướng và phần còn thiếu. Các tệp QA liên kết trong chỉ mục là bằng chứng lịch sử.

Mở [trang tra cứu Adelaide](knowledge/siliconstack-dev-adelaide/tra-cuu.html) bằng Chrome hoặc Edge để xem URL, chức năng, element và locator ngoại tuyến. Sau khi cập nhật KB, chạy `node scripts/build-knowledge-view.mjs` từ thư mục chứa `package.json` để tạo lại trang.

Hai quyền dùng chung thư mục `knowledge/siliconstack-dev-adelaide/`. Mỗi quyền có tệp `current` và lịch sử riêng.

| Quyền | Đường dẫn từ thư mục này |
|---|---|
| QA | [published/current](knowledge/siliconstack-dev-adelaide/published/current), kèm [atlas](knowledge/siliconstack-dev-adelaide/published/README.md) |
| super-admin | [super-admin/current](knowledge/siliconstack-dev-adelaide/super-admin/current) |

Các lần quét Adelaide super-admin ban đầu mang nhãn `STG` cũng thuộc Dev. Revision và báo cáo gốc đã được lưu trong `super-admin/runs/` và `super-admin/reports/`, giữ nhãn lịch sử để bảo toàn checksum. Revision cuối mang nhãn cũ là `fcb95bba-92ab-4c2b-aaf0-b07075ace4c2-b15367fc-d36e-4580-ad3c-316ac2d00eb1`.

## File index
- `MASTER_IMPLEMENTATION_PLAN.md`: scope, architecture, file-by-file implementation, milestones.
- `AGENTS.md`: rule bắt buộc cho coding agent và scanner agent.
- `PROMPT_IMPLEMENT.md`: master prompt dành cho Codex / Claude Code.
- `docs/01_AUTH_BROWSER.md`: login, session, tab, frame, browser lifecycle.
- `docs/02_DISCOVERY_ALGORITHM.md`: scan, dynamic UI, URL/state graph, locator, checkpoint.
- `docs/03_KNOWLEDGE_CONTRACT.md`: YAML, ID, version, SDK lookup và validation.
- `docs/04_CLI_MCP_CONTRACT.md`: shared core, CLI, SDK, MCP, usage.
- `docs/05_SECURITY_TEST_ACCEPTANCE.md`: safety policy, fixtures, acceptance, metrics.
- `docs/06_REFERENCES.md`: nguồn kỹ thuật chính thức.
- `config/scanner.example.yaml`, `config/mcp.example.json`, `.env.example`, `.gitignore`: mẫu cấu hình.
- `schemas/knowledge.schema.json`, `schemas/config.schema.json`: JSON Schema cho các YAML.
- `examples/knowledge/`: ví dụ bundle YAML có liên kết page/state/element/transition.

## Giới hạn
Chưa có URL staging được cấp phép. Các selector, URL, option và số liệu trong ví dụ là giả lập. Không cam kết crawl được tất cả quyền, dữ liệu, state động hoặc thao tác thay đổi dữ liệu; báo cáo phần bỏ qua/không truy cập được. Không chứa mật khẩu/session thật.

## SDK và MCP

Chạy npm ci, npx playwright install chromium và npm run build trước khi dùng. Scanner ghi phiên bản KB vào knowledge/runs/, rồi đổi file pointer knowledge/current. Các lệnh phải dùng cùng working directory và config. Dùng output root riêng cho từng scope. Node 22.16 có cảnh báo experimental cho SQLite trên stderr.

```ts
import { ScannerService, openKnowledge, findElements, resolveLocator } from '@wks/core';
const service = await ScannerService.fromFile('config/scanner.local.yaml');
const auth = await service.verifyAuth();
if (auth.status === 'verified') {
  const {runId} = await service.startScan();
  const result = await service.waitForRun(runId);
  console.log(result.status, result.details);
}
const kb = await openKnowledge('knowledge/current');
const matches = findElements(kb, {name: 'Filter'});
if (matches.length === 1) {
  const locator = await resolveLocator(page, matches[0]); // page ở state tương ứng
}
```

Dùng config/mcp.example.json với đường dẫn tuyệt đối và cấu hình working directory cho host. MCP trả runId để poll, auth manual trả challengeId. Có thể lấy stateId từ lần scan passive để thêm actionRules khớp chính xác route, stateId, action và locator. Ctrl+C checkpoint CLI, dùng scan --resume RUN_ID cùng config. Với auto-login, cấp secret qua biến môi trường có tên trong config. auth clear xóa session và dedicated profile của scope. Journal vẫn giữ để resume.

Sau khi publish, lượt `scan` kế tiếp với cùng cấu hình dùng dấu hoàn tất trong journal để bỏ qua URL đã xử lý và tiếp tục theo các liên kết đã ghi nhận. Trang lỗi khi truy cập hoặc chưa xử lý xong vẫn có thể được thử lại. Giới hạn quan sát của trang được giữ trong báo cáo. Dùng `--incremental` khi muốn chủ động kiểm tra lại nội dung đã thay đổi. Lượt quét cũ chưa có dấu sẽ được kiểm tra lại một lần. Trong trạng thái lượt quét, `activePage` là trang đang xử lý, `skipped` là số trang đã bỏ qua và `pending` là số URL còn trong hàng đợi.

Đối với menu SPA không có `href`, dùng quy tắc click có `intent: discover_route` khi đã bật `followDiscoveredRoutes` và `exploreActions`. Quy tắc cần khớp route nguồn, stateId đã quan sát và locator VERIFIED của đúng một link hoặc menuitem. Scanner mở mục đó, kiểm tra phiên và URL đích theo allowlist rồi đưa URL vào hàng đợi. Việc quét nội dung đích vẫn chịu giới hạn `maxPages`. Nếu dashboard thay đổi stateId hoặc locator, cần xác minh lại quy tắc.

Với Adelaide Mini Garage, sau khi đăng nhập hãy chạy `node scripts/scan-adelaide.mjs` từ thư mục chứa `package.json`. Lệnh này dùng cấu hình local, phiên Adelaide và bộ quy tắc đọc API CRM. Cấu hình dashboard Adelaide dùng các quy tắc `discover_route` cho 11 mục menu ngoài Dashboard. Khi mở nhiều mục cùng cấp, scanner quay lại trang nguồn và xác minh lại trạng thái trước lần bấm tiếp theo. Các mục cùng dẫn tới một URL dùng chung một vị trí trong hàng đợi.

Các lệnh search, validate, diff đọc được cả bundle ví dụ và revision đã publish. Command trả JSON. Exit 2 cho config/KB sai, 3 cho auth, 4 cho partial/cancel, 5 cho runtime và 6 cho policy/lock.

## Dữ liệu riêng và giới hạn quan sát

Session và journal nằm trong output.privateRoot theo scope. Knowledge nằm trong output.root. Mặc định lưu local cho đến khi owner dọn dữ liệu. Dùng auth clear để xóa session và dedicated profile. Để hết thời hạn lưu của một scope, đóng các client trước khi dọn thư mục riêng của scope. Chỉ dọn các revision cũ sau khi xác định revision mà current đang tham chiếu.

Mỗi rule chạy trên một route, một state và một element xác minh được. Điền actionRules từ kết quả passive của chính ứng dụng. Payload cho fill/select chưa có trong schema 1.0.0. Với action cần popup đến muộn, dùng intent open_popup hoặc open_new_tab. Quan sát và chờ đều có timeout. Cross-origin frame cần thuộc origin và path đã duyệt, frame selector phải xác minh ở từng cấp.

Native select và listbox ghi lựa chọn phân loại có thể công bố. Option ngoài danh sách nhãn phân loại an toàn được lược bỏ nội dung và báo partial. Với table có data-row-key-column cùng data-action, SDK có resolveRowAction(page, state, tableId, actionName, rowKey) để người dùng bind khóa thật và kiểm tra tính duy nhất ngay trong bảng. Giá trị người dùng nhập và dữ liệu dòng không thuộc KB.

Xem progress.md và evidence/ để đối chiếu kết quả fixture. Snapshot fixture được lưu dưới knowledge/fixture. Các thư mục runs chứa output bất biến. Truyền knowledge/fixture/current vào lệnh validate hoặc search.


Bản kiểm chứng M0–M6 trên fixture đã qua 8 test unit/integration và 14 test Chromium E2E. Xem [ma trận T01–T16 và giới hạn staging](progress.md).

Để dùng SDK trong một project Node khác, build scanner rồi cài package từ đường dẫn local bằng npm install "<đường-dẫn-đến-wks-phase1-plan>". Gói npm chứa dist, schema, cấu hình mẫu và README. npm pack --dry-run --json hiển thị danh sách file trước khi đóng gói.

