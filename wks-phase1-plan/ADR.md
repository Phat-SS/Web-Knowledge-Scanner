# Quyết định kiến trúc Phase 1

| Hạng mục audit | Tái sử dụng | Phần triển khai |
|---|---|---|
| Source, CI, package và Git | Workspace ban đầu chỉ chứa bộ kế hoạch | Package TypeScript strict tại thư mục chứa schema, có lockfile |
| Hợp đồng | Hai JSON Schema, tám YAML mẫu, hai cấu hình mẫu | Sinh type từ schema, Ajv Draft 2020-12, kiểm tra reference và checksum |
| Auth và browser | Các selector có cấu trúc trong config | Playwright Chromium chuyên dụng, SQLite exclusive lock theo scope, ACL riêng trên Windows |
| Discovery | Origin, route, actionRules và budget của schema | BFS, kiểm tra action trên state sống, khôi phục từng nhánh trên tab thuộc scanner |
| Persistence | Cấu trúc bundle mẫu | SQLite giữ frontier và action intent, YAML ở revision bất biến, file current thay đổi bằng rename |
| Client | Hợp đồng trong docs/04_CLI_MCP_CONTRACT.md | SDK nội bộ, CLI và 12 MCP tool qua stdio |

Scope ghép app ID, environment, role, locale và account alias. File khóa SQLite được hệ điều hành giải phóng khi process chết. Một browser owner thực hiện các thao tác tuần tự. Session được tái kiểm tra bằng route được duyệt, marker thành công duy nhất đang hiển thị và login form đã biến mất.

State và element dùng hash semantic theo page và scope DOM. Các node thiếu thuộc tính để phân biệt được ghi nhận thành nhóm với số lượng và limitation. Locator chỉ được VERIFIED sau khi count bằng một và so sánh đúng node qua handle. Knowledge reader kiểm tra hợp đồng đã lưu. SDK resolve kiểm tra lại metadata trên page do caller cung cấp.

Schema là hợp đồng public. Các điều kiện allOf được giữ nguyên cho Ajv. Bước sinh type bỏ riêng các điều kiện mà generator không biểu diễn được. Sidecar checksums, current và journal nằm ngoài schema YAML. Mỗi action có intent được commit trước khi phát lệnh. Resume bỏ qua intent chưa biết kết quả. State giữ lại từ lần scan trước có observedAt gốc và được báo retained_not_observed.

Working directory là gốc ghi file, có thể truyền root rõ ràng cho ScannerService.fromFile. CLI và MCP dùng cùng working directory. CDP không có bằng chứng ownership trong schema hiện tại nên config bị từ chối. Rule fill/select không có trường payload được duyệt nên scanner ghi blocked. Các chế độ gửi dữ liệu cho AI và chụp màn hình cũng bị từ chối. Dùng launch hoặc dedicated persistent profile cho Phase 1.
