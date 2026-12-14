# Đối chiếu lựa chọn trên CRM-Dev Adelaide

Dùng [báo cáo toàn hệ thống](system-report.json) và [trang tra cứu ngoại tuyến](automation.html) cho quyền Super Admin. [Danh sách gốc](system-plan.json) có 66 mục, gồm 12 mục thiếu trạng thái và 58 mục thiếu lựa chọn, trong đó 4 mục thuộc cả hai nhóm. QA chỉ đối chiếu thông tin lịch sử. Mỗi tệp bằng chứng có thời điểm quan sát riêng.

## Đọc kết quả

- `rows[].observations` liên kết tệp JSON theo giai đoạn. `tabs` ghi trạng thái sau khi mở tab và đích đến đã che mã bản ghi. Chỉ dùng kết quả `selected` khi đã kiểm tra lại quyền và bản ghi phù hợp.
- `lists` theo dõi từng dropdown đang bật trong tập gốc. `file` và `offset` chỉ vị trí trong bằng chứng. Tra trong `steps` nếu `conditional` là true, các trường hợp còn lại tra trong `controls`. Dùng `verifiedTrigger` của chính lần quan sát đó. Khi `runtimeOnly` là true, phải xác định lại phần tử trên trang hiện tại.
- `local.refs` ánh xạ từng nhãn phân biệt thành mã HMAC theo phạm vi URL và khóa cục bộ. `enabled` biểu thị trạng thái khả dụng. Nếu `ambiguous` là true hoặc nhãn lặp trong lần kiểm tra trực tiếp, cần khóa nghiệp vụ thứ hai để chọn đúng. Không dùng vị trí trong mảng để chọn phần tử trên giao diện.
- Các lần quét `stable-*` kiểm tra trùng nhãn qua các nhóm hiển thị khi cuộn, tránh phụ thuộc toạ độ lúc giao diện đang chuyển động. Ưu tiên kết quả mà báo cáo liên kết. Các tệp quét trước đó phục vụ kiểm tra lịch sử.
- `runtimeGroup` chứa bằng chứng cho các dropdown cùng trang mà chưa thể ghép riêng qua nhiều phiên. Không suy ra thứ tự cố định. `emptyObservations` là những lần CRM hiển thị giao diện rỗng. Kết quả phụ thuộc vào dữ liệu, truy vấn và lựa chọn cha.
- `options_partial` kiểm tra đủ nhãn công khai. Mã đối chiếu không giải mã thành tên. `indexCoverage` phân biệt danh sách có mã và locator riêng (`indexed`), phụ thuộc điều kiện (`context_required`), có nhãn trùng (`ambiguous`), chỉ ghép được theo nhóm (`group_only`) và thiếu giá trị (`missing_values`). Cuộn tới cuối giao diện không xác nhận mọi dữ liệu trên máy chủ.
- Số lượng `summary.references` và `summary.hidden` cộng trên những danh sách đã ghép riêng. Cùng một nhãn có thể xuất hiện trong nhiều danh sách. Không cộng các giai đoạn của cùng trang để suy ra số lựa chọn duy nhất.

## Ví dụ Playwright chỉ đọc

Chạy từ thư mục gói. Đoạn dưới nhận một trang đã mở đúng dropdown, một hàng của báo cáo, danh sách đã ghép, nhãn từ fixture riêng và hàm kiểm tra phạm vi. Hàm kiểm tra phải xác nhận đúng phiên, tổ chức, quyền, URL, bản ghi, bộ lọc và dropdown đang mở. Không truyền nhãn thật vào log, tên test, trace hoặc ảnh chụp.

```js
import fs from "node:fs";
import assert from "node:assert/strict";
import { fixtureRef, resolveLocalOption } from "./scripts/local-options.mjs";

export async function verifyFixture(page, row, list, fixtureLabel, guard) {
  assert(row.lists.includes(list) && list.file && list.verifiedTrigger);
  const root = "knowledge/siliconstack-dev-adelaide/super-admin/";
  const evidence = JSON.parse(fs.readFileSync(root + list.file, "utf8"));
  assert.equal(evidence.route, row.route);
  const optionSet = (evidence.steps ?? evidence.controls)[list.offset];
  const expected = fixtureRef(optionSet.local, fixtureLabel);
  assert(expected?.enabled && !expected.ambiguous);
  const handle = await resolveLocalOption(page, guard, optionSet, expected.ref);
  try {
    await guard();
    assert(await handle.isVisible());
  } finally {
    await handle.dispose();
  }
}
```

Khóa 32 byte nằm trong thư mục người dùng `%LOCALAPPDATA%\Web-Knowledge-Scanner\local-keys` trên máy quét. Không đưa khóa vào Git hay báo cáo. Nếu máy chạy test không có cùng khóa, dùng hàm `options(page, guard, field, [fixtureLabel])` trong `scripts/follow-options.mjs` để kiểm tra trực tiếp các fixture đã biết. Kiểm tra cả `duplicate`, `loading`, `reachedEnd` và `fixtureMatches`. Nếu mất khóa, phải tạo lại chỉ mục trong thư mục bằng chứng mới. Không trộn mã giữa các khóa.

## Chạy tiếp

Dùng cấu hình cục bộ và phiên đã xác thực. Mỗi lần chỉ chạy một tiến trình quét. Các lệnh bỏ qua tệp đã có và không thực hiện lưu form.

```powershell
node scripts/read-audit.mjs --dependencies --system --indexed
node scripts/read-audit.mjs --dependencies --system-close --indexed
node scripts/read-audit.mjs --dependencies --system-parents --indexed
node scripts/read-audit.mjs --dependencies --system-retry --indexed --left
node scripts/read-audit.mjs --dependencies --system-stable --indexed
node scripts/read-audit.mjs --records --record-options --record-states --indexed
node scripts/read-audit.mjs --records --record-options --record-states --tab-retry --indexed --left
node scripts/read-audit.mjs --records --record-options --record-states --record-view --indexed
node scripts/read-audit.mjs --records --record-options --record-states --record-view --fragments --indexed
node scripts/read-audit.mjs --dependencies --system-focus --indexed
node scripts/read-audit.mjs --records --record-options --record-states --record-view --fragments --settled-view --indexed
node scripts/read-audit.mjs --records --record-options --record-states --record-view --fragments --settled-view --filtered-tab --indexed
node scripts/read-audit.mjs --records --record-options --record-states --record-view --fragments --settled-view --scope-tab --indexed
node scripts/build-automation.mjs
node scripts/check-automation.mjs
node scripts/check-followup.mjs
```





## Kết quả ngày 14/12/2026

Đã kiểm tra 66/66 mục và xác nhận 29/29 lần chuyển tab trên 8 mẫu bản ghi. Lần khôi phục Customer History sau tab cuối không thành công. Chỉ sử dụng bằng chứng đã xác nhận trước đó và mở lại bản ghi khi cần. Một số yêu cầu mạng bị chặn trong chế độ chỉ đọc. Chưa xác nhận mọi cấu hình nghiệp vụ.

Trong 154 dropdown đang bật, 136 ô có bằng chứng riêng gồm 17.814 lượt nhãn phân biệt theo từng danh sách, trong đó 17.512 lượt nhãn được ẩn. 10 ô khác có bằng chứng theo nhóm. 8 ô còn lại hiển thị rỗng trong các lần thử. Có 31 danh sách có nhãn trùng, với 53 mã cần phân biệt thêm. Không dùng các mã này để chọn tự động khi thiếu khóa phụ.

| Độ phủ theo URL | Số URL |
|---|---:|
| Có mã riêng và locator cho tất cả các danh sách quan sát | 23 |
| Phụ thuộc điều kiện khi chạy | 3 |
| Cần phân biệt nhãn trùng | 22 |
| Có ô chỉ xác nhận theo nhóm | 5 |
| Còn danh sách rỗng | 5 |

Hai URL Touchpoints chưa có Zalo OA. Trang tạo lead còn trống Lead Type, Lead Score, Vehicle Interior Color và Vehicle Exterior Color. Trang tạo Satisfaction Service Link chưa có Dealership. Bốn URL này vẫn còn thiếu trạng thái. Trang tạo Loyalty Benefits còn trống Tier. Chỉ mục công khai vẫn đánh dấu 58 URL thiếu nhãn đầy đủ. Không suy ra dữ liệu không tồn tại chỉ từ kết quả rỗng trong một tổ chức.

Đã kiểm tra 194 mục và các bộ lọc trong giao diện ngoại tuyến, tính nhất quán giữa báo cáo và bằng chứng, fixture trùng nhãn, nhãn bị ẩn, lựa chọn bị khóa, thay đổi phạm vi và khóa cục bộ sai. Chín unit test đã qua. Không thử lưu thay đổi nghiệp vụ.
