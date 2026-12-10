# 07 — Đánh giá: KB hiện có đã đủ để AI tự viết automation test chưa?

Ngày đánh giá: 10/12/2026. Nguồn số liệu: `knowledge/siliconstack-dev-adelaide/published/atlas/deep-scan.json` (122 trang, quét 09/12/2026) và `atlas/coverage.json`. Đây là ảnh chụp của KB cũ, không tự cập nhật; KB mới do crawler sinh ra tự báo cáo mức sẵn sàng trong `READINESS.md`.

## Kết luận

**Chưa đủ.** Đủ để AI viết smoke test điều hướng (biết URL, menu, tiêu đề, bảng, API nền). Chưa đủ để AI viết test form/CRUD đáng tin cậy, vì phần lớn control thao tác được chưa có locator ổn định và không có danh sách option của dropdown.

## Đã có và dùng được

| Hạng mục | Số liệu |
|---|---|
| Trang/biến thể URL đã quét | 122 (0 lỗi tải, 2 redirect) |
| Trang có form / bảng / dialog | 107 / 81 / 55 lần mở thử |
| Endpoint API quan sát được | 190 (+13 endpoint của shell) |
| Locator VERIFIED trong atlas (`count==1` và đúng node) | 4.944/9.148 element (54%); control tương tác 72% |
| Tách quyền và checksum, validate schema | có (CLI `validate`) |

## Khoảng trống chặn việc sinh test

| # | Khoảng trống | Bằng chứng | Hệ quả cho AI |
|---|---|---|---|
| 1 | Field không có locator | 232/531 field (44%) `locator=null` | Không biết chọn field nào |
| 2 | Locator bằng id tự sinh, đổi mỗi lần render | 179 field dùng `rc_select_N` | Test vỡ ngay lần chạy sau |
| 3 | Chỉ ~120/531 field (23%) có locator vừa duy nhất vừa ổn định | 531 − 232 − 179 | Không đủ tin cậy để sinh test |
| 4 | Button không có locator | 153/365 (42%) | Không thao tác được |
| 5 | Không có option cho dropdown | 0/179 select có danh sách option | Không biết dữ liệu hợp lệ để chọn |
| 6 | Dialog mở thử thất bại | 15/55 timeout `locator.click` | Form tạo/sửa thiếu cấu trúc |
| 7 | Không có xác nhận ràng buộc | `emptySubmitWithErrors = 0` | Không có quy tắc validation. Crawler mới cố ý **không** gửi form để tránh tạo dữ liệu thật; lấy `required`/`maxlength` từ DOM |
| 8 | Quy trình rời rạc | nhiều script rời trong `scripts/` và `.wks/`, 2 kho (QA và super-admin), không script nào tự đăng nhập lại | Phiên hết hạn giữa chừng làm dừng quét, phải chạy tay |
| 9 | Chưa có artifact “dành cho AI” | KB là JSON thô hàng chục MB | AI tốn token, thiếu hướng dẫn dùng |

## Việc đã làm để lấp khoảng trống

`src/crawler/` (CLI `wks-crawl`) thay các script rời bằng một vòng quét duy nhất:

- Tự đăng nhập lại khi hết phiên (URL về `/auth/`, marker đăng nhập hiện ra, hoặc API trả 401), rồi quét lại đúng trang đang dở. Quét đến khi hàng đợi rỗng thì **dừng**. MFA/captcha hoặc sai mật khẩu thì dừng ngay, không thử lại (tránh khóa tài khoản), checkpoint được giữ để chạy tiếp.
- Locator chỉ được ghi `VERIFIED` khi khớp đúng 1 node và đó chính là element đã quan sát (gắn thẻ DOM tạm). Id tự sinh bị loại; ưu tiên `data-testid` → id ổn định → `name` → `aria-label` → form-item theo nhãn → placeholder → role+name → có scope theo dialog/card.
- Mở dropdown để lấy option (che email/số điện thoại), mở tab, mở dialog/drawer qua nút mở được phép (chặn các nút Delete/Save/Send/Export…), chỉ đóng bằng Escape/Cancel.
- Sinh brief Markdown cho từng trang, `locator-index.json`, Page Object Playwright, `AI_GUIDE.md`, và `READINESS.md` với ngưỡng đạt: ≥ 90% control có locator ổn định, ≥ 80% dropdown có option, không có trang lỗi, hàng đợi rỗng.

## Chưa chứng minh

Các test e2e chạy trên một CRM giả lập (đăng nhập 2 bước, chọn organisation, hết phiên giữa chừng, tab/select/dialog kiểu Ant Design). **Chưa có lần quét nào trên CRM-Dev thật bằng crawler mới.** Con số 90%/80% là ngưỡng đặt ra, chưa phải kết quả đo. Chạy `crawler/Invoke-Crawl.ps1`, đọc `kb/READINESS.md` rồi mới quyết định có đủ hay không. Các control còn thiếu locator ổn định sẽ cần dev thêm `data-testid`.
