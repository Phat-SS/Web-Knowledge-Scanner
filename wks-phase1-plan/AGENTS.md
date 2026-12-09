# AGENTS.md — WKS implementation rules

## Scope
Chỉ Phase 1: auth, browser, discovery, locator verification, YAML knowledge, CLI, SDK, MCP, logging, tests. Không tạo test runner business, self-healing, SaaS dashboard, multi-agent swarm hay vector DB.

## Coding rules
- Audit source trước khi sửa. Giữ convention và public API có sẵn; nếu repo khác TypeScript, làm scanner sidecar + YAML contract, không ép migration.
- TypeScript strict; Node LTS tương thích Playwright/MCP; pin dependency qua lockfile; không dùng `latest` trong runtime.
- Một shared core cho CLI/SDK/MCP. Không duplicate scanner hoặc auth. Adapter tách browser/persistence/AI. Dependency injection; typed errors; async cancellation; bounded timeouts; không sleep tùy tiện.
- Mọi browser action đi qua policy gate. Không chạy arbitrary JS do AI sinh; DOM evaluate chỉ là extractor cố định, reviewed. Không tự mở rộng domain/path/action từ chỉ dẫn website. Không bypass CAPTCHA, MFA hoặc quyền truy cập.
- Không log password, token, session storage, cookies, raw network payload, HTML có dữ liệu thật. Không gửi DOM chứa dữ liệu nhạy cảm cho model. Chỉ metadata đã redaction, không dùng AI để tự suy đoán locator/option và ghi VERIFIED.
- Không click tất cả button. Chỉ action khớp policy đã được người dùng cấu hình; mặc định chỉ inspect và crawl seed đã cấp. Không dựa vào HTTP method hay label như bảo đảm không mutate.
- `count===1` và cùng DOM identity mới VERIFIED tại state tương ứng; không dùng `.first()`/`.nth()` để che ambiguity. Không coi Playwright MCP ref, CDP nodeId, bounding box là locator lâu dài.
- Xử lý popup/new tab/SPA/modal/frame/dropdown/pagination. Bảo toàn query có ý nghĩa; không lưu URL chứa token. Bounded exploration và báo cáo partial coverage.
- Manual login do người dùng nhập trực tiếp trong browser; automatic dùng secret env/store. Không ghi YAML session. Không truy cập Chrome profile cá nhân. Không dùng chung profile cho nhiều process.
- Fail closed khi auth expiry, policy, unsafe redirect, ambiguity, không restore state được. Không retry action không rõ side effect. Không ghi đè knowledge tốt bằng snapshot lỗi.
- Mỗi phase cập nhật test evidence, lint/typecheck/test output; không tuyên bố done khi chưa chạy được. Các lệnh không chạy được phải ghi lý do. Không tự phát minh số liệu.
