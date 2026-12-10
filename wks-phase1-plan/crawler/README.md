# WKS Crawler — quét web app đã đăng nhập thành Knowledge Base cho AI viết automation test

Quét toàn bộ trang, URL, control, tab, dialog, dropdown, bảng và API của một web app, lưu thành KB có cấu trúc. **Tự đăng nhập lại khi hết phiên và chỉ dừng khi quét xong** (hoặc khi gặp lỗi không thể tự xử lý như MFA/captcha/sai mật khẩu).

Mã nguồn: `src/crawler/`. Đánh giá KB cũ và khoảng trống: [docs/07_READINESS_ASSESSMENT.md](../docs/07_READINESS_ASSESSMENT.md).

## Chạy

```powershell
npm ci
npx playwright install chromium
./crawler/Invoke-Crawl.ps1            # tiếp tục checkpoint hoặc bắt đầu mới
./crawler/Invoke-Crawl.ps1 -Fresh     # bỏ checkpoint, quét lại toàn bộ
./crawler/Invoke-Crawl.ps1 -Limit 5 -Headed   # thử 5 trang, thấy trình duyệt
./crawler/Invoke-Crawl.ps1 -Command finalize  # dựng lại index/page object từ trang đã quét
```

Thông tin đăng nhập lấy theo thứ tự: biến môi trường `WKS_EMAIL`/`WKS_PASSWORD` → file DPAPI `.wks/private/crm-dev-credential.xml` (cùng tài khoản Windows). Chỉ đặt cho tiến trình con và xóa sau khi chạy. Có thể dùng `npm run crawl` với file `.env` (đã bị Git bỏ qua).

## Vòng đời một lần quét

1. Mở phiên đã lưu (`.wks/private/crawler/session.json`); nếu không hợp lệ thì đăng nhập (kể cả bước chọn organisation).
2. Click lần lượt các mục menu sidebar để biết route (menu SPA không có `href`).
3. Với mỗi URL trong hàng đợi: tải trang → chờ spinner biến mất → thu element → xác minh locator → mở dropdown/tab/dialog (chỉ đọc) → ghi `pages/<id>.json` + `.md` → thêm link mới vào hàng đợi.
4. **Hết phiên** (về `/auth/`, hiện form đăng nhập, hoặc API 401 từ origin đã khai báo): đăng nhập lại và quét lại trang đang dở (tối đa `maxExpiriesPerPage`, mặc định 5).
5. Hàng đợi rỗng → dựng index, coverage, page objects, `READINESS.md` → thoát.

Checkpoint ở `kb/.state/checkpoint.json` sau mỗi trang. Ctrl+C an toàn; chạy lại để tiếp tục.

Mã thoát: `0` hoàn tất · `2` config sai · `3` dừng vì auth (thiếu thông tin, bị từ chối, cần MFA/captcha, quá nhiều lần đăng nhập lại) · `4` chưa hoàn tất hoặc có trang lỗi · `5` lỗi runtime.

## An toàn

- Không bao giờ gửi form. Dialog chỉ để **mở** rồi đóng bằng Escape/Close/Cancel. Nút khớp `probe.denyPatterns` (delete, save, send, submit, export, publish, …) không bị click; deny luôn thắng allow.
- Chỉ ghi URL trong `allowedPathPrefixes` và cùng origin; `deniedPathPrefixes` bị chặn. Trang bản ghi (`/customers/123`) chỉ quét `maxPerTemplate` đại diện.
- Sai mật khẩu **không** được thử lại. MFA/captcha không bị vượt qua.
- Không lưu giá trị nhập, cookie, token hay body request; chỉ lưu **tên khóa** của query/body API. Nhãn option dropdown được che email/số điện thoại (`probe.optionLabels: false` để chỉ lưu số lượng).
- Quyền chạy trên dữ liệu **Dev dùng chung**: các thao tác duy nhất là click mở menu/tab/dropdown/dialog.

## Cấu trúc KB đầu ra (`output.dir`)

| Đường dẫn | Nội dung |
|---|---|
| `index.json` | Mục lục mọi trang |
| `pages/<id>.md` | Bản tóm tắt gọn cho AI: field (bắt buộc, maxlength, option), nút, tab, dialog, bảng, API, locator đã xác minh |
| `pages/<id>.json` | Chi tiết đầy đủ, locator thay thế, trạng thái |
| `locator-index.json` | `pageId → elementKey → code Playwright` |
| `page-objects/*.ts` | Page Object Playwright sinh tự động (`@playwright/test`) |
| `shell.json`, `navigation.json` | Sidebar/header dùng chung, cây menu → route |
| `api-endpoints.json` | Endpoint XHR/fetch, status, khóa query/body |
| `auth.json` | Các bước đăng nhập (chỉ tên biến môi trường) |
| `READINESS.md`, `coverage.json` | Mức sẵn sàng, chỉ số, các điểm còn thiếu |
| `AI_GUIDE.md` | Quy tắc cho AI khi viết test từ KB |

## Áp dụng cho app khác

Sao chép `config/crm-dev.yaml`, sửa `baseUrl`, `allowedPathPrefixes`, các bước `auth.steps` (`fill`/`click`/`antdSelect`), `successMarker`, `loggedOutMarkers` và origin API. Bộ trích xuất hiện tối ưu cho Ant Design (`.ant-form-item`, `.ant-select`, `.ant-modal`, `.ant-table`); app dùng thư viện UI khác vẫn có locator theo role/label/testid nhưng ít thông tin form hơn.

## Giới hạn đã biết

- Danh sách ảo/lazy-load chỉ lấy tối đa `maxOptionsPerSelect` option; `options(N+)` nghĩa là chưa đủ.
- Không vào iframe, shadow DOM đóng, canvas.
- Control không có locator duy nhất được ghi `NO UNIQUE LOCATOR`. Hãy yêu cầu dev thêm `data-testid` thay vì dùng locator theo vị trí.
- Không thu quy tắc validation phía server (vì không submit). Chỉ có `required` và `maxlength` từ DOM.
