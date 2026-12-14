# Automation test cho Adelaide Mini Garage

Mở [trang tra cứu ngoại tuyến](automation.html) để tìm URL, trường, nút và sao chép locator Playwright. [Chỉ mục JSON](automation-index.json) liên kết từng URL với dữ liệu trong [read-audit](read-audit/). Bản này bổ sung cho knowledge hiện hành và giữ nguyên con trỏ `current`.

## Đợt quét toàn hệ thống ngày 14/12/2026

Mở [hướng dẫn sử dụng mã nhãn](SYSTEM-SCAN.md) và [báo cáo 66 mục](system-report.json) để xem kết quả mới nhất. Các số liệu ở những lần quét bên dưới được giữ theo từng mốc.

## Dùng khi viết test

1. Chọn đúng môi trường CRM-Dev, quyền Super Admin và Adelaide Mini Garage. Tệp QA trong phần nguồn là dữ liệu lịch sử. Luồng đăng nhập tham khảo [01-login.json](../published/atlas/01-login.json).
2. Dùng `route` để xác định điểm vào. Thay `{id}` hoặc `:recordId` bằng khóa fixture được cấp cho lần chạy. Không dùng ID trên môi trường khác. Đối chiếu `resolved` và giữ query như `tab`, `view` và `preset`.
3. Chờ marker đúng organisation, URL đích, trạng thái tải và phần tử thực sự hiển thị. Các API trong `readiness` lấy từ [atlas cũ](../published/atlas/deep-scan.json). Kiểm tra lại với ứng dụng trước khi dùng làm điều kiện chờ. [Danh mục API cũ](../published/atlas/deep-scan-api.json) cung cấp method, tham số và mã phản hồi đã quan sát.
4. Dùng `state.elements` cho trạng thái ban đầu. Với `openings`, tìm `trigger.id` trong locator của trạng thái nguồn, mở đúng control rồi kiểm tra URL, tab được chọn hoặc lớp nổi. Trường `from` cho biết URL nguồn khi mở các tab liên tiếp. Không giả định mỗi lần bấm đã mở một màn hình khác.
5. Mỗi locator được giữ lại có đúng một kết quả và cùng DOM node lúc quan sát. Kiểm tra lại khi chạy. Trường thiếu locator chưa đủ bằng chứng cho selector duy nhất. Với `rowScoped`, tìm đúng bản ghi bằng khóa fixture và kiểm tra số kết quả trước khi thao tác. Không chọn dòng theo vị trí.
6. `required`, `disabled`, `readOnly`, `maxLength`, `checked`, `placeholder` và cột bảng là tín hiệu giao diện tại thời điểm quét. Xác minh quy tắc nghiệp vụ bằng test riêng. Dropdown chỉ ghi số option đang render và nhãn phân loại an toàn. Dữ liệu người dùng, tên bản ghi và giá trị nhập không dùng làm dữ liệu test.

## Hiểu độ phủ

`union` gộp checkpoint và atlas theo mẫu URL. Hai đại diện Call Centre dùng chung mẫu. `live` đếm URL có tệp mới, gồm cả chuyển hướng và trang trống. `uniqueDestinations` loại bỏ đích trùng và trang không có control. `previousPartial` đếm mục từng thiếu đã có tệp mới. `verified` và `controls` đếm lượt quan sát qua nhiều trạng thái nên có thể lặp. `openings` gồm cả dropdown không hiện option.

| Dấu hiệu | Ý nghĩa khi viết test |
| --- | --- |
| request_blocked | Có yêu cầu mạng bị chặn trong lúc quan sát. Kiểm tra lại phụ thuộc dữ liệu của trang. |
| readiness_timeout, transition_timeout | Chưa thấy giao diện ổn định trong giới hạn chờ. |
| transition_unconfirmed, more_states | Chưa xác nhận được một thao tác hoặc còn trạng thái chưa mở. |
| unresolved, needs_row_key | Cần xác minh locator hoặc gắn khóa bản ghi ở runtime. |
| options_partial | Không có bằng chứng đã duyệt hết danh sách động. |
| requires_binding | Cần bản ghi mẫu hợp lệ hoặc đường dẫn cụ thể trong phạm vi được phép. |
| no_content, main_not_ready | Không thấy control trong vùng nội dung đã quét. |
| redirect, not_found, unverified_redirect, query_changed | Đối chiếu đích và dữ liệu đầu vào trước khi viết assertion. |

## Chạy tiếp

Từ thư mục `wks-phase1-plan`, dùng bản build hiện hành và phiên riêng đã xác minh qua `scripts/crm-login.mjs`. Chạy tuần tự để giữ khóa phiên. Phạm vi đọc gồm URL checkpoint phù hợp cấu hình, các trang Reports đã duyệt và tab Settings của Touchpoints đã có trong atlas. Không submit form, lưu, xóa hoặc gửi tin.

```powershell
node scripts/read-audit.mjs
node scripts/read-audit.mjs --retry
node scripts/read-audit.mjs --tabs
node scripts/read-audit.mjs --recheck
node scripts/build-automation.mjs --sanitize
node scripts/check-automation.mjs
```

Lệnh đầu tiếp tục phần thiếu. Lượt retry kiểm tra các trạng thái chờ quá hạn, thao tác chưa xác nhận và một số form phức tạp. Lượt tabs kiểm tra tab còn lại trong giới hạn trạng thái. Lượt recheck dùng kết quả chẩn đoán để mở tuần tự các trang chưa có nội dung. Bước tổng hợp kiểm tra dấu vết xác minh, băm locator, liên kết nguồn và lọc thông tin bản ghi. Bước cuối kiểm tra trang tra cứu trong Chromium ngoại tuyến.

## Mốc trước khi quét trường phụ thuộc ngày 14/12/2026

[Danh sách ban đầu](option-plan.json) giữ nguyên 88 URL thiếu trạng thái và 53 URL thiếu lựa chọn. Hai nhóm có 25 URL chung. [Báo cáo đối chiếu](followup.json) dùng 116 URL duy nhất, kèm kết quả tìm mẫu bản ghi. Đọc `rows[].initial` và `rows[].remaining` để so sánh cùng một nhóm. Chỉ mục chung còn bao gồm những khoảng trống phát hiện thêm trong lượt mới.

Đã mở được 9/9 mẫu và kiểm tra lại 116/116 URL. Trong nhóm ban đầu, 29/88 URL còn thiếu trạng thái và 46/53 URL còn thiếu danh sách lựa chọn đầy đủ. Hai nhóm còn thiếu có 61 URL riêng biệt. 45 trong 46 URL thiếu lựa chọn có nhãn đã ẩn. Trường Tier trên trang tạo quyền lợi không hiện lựa chọn.

Trong 234 lượt kiểm tra dropdown, 170 danh sách có dữ liệu và đã cuộn tới cuối, 20 control bị vô hiệu, 25 bị lớp giao diện khác che và 19 không hiện lựa chọn. Có 64 danh sách giữ đủ nhãn hiển thị. Trường `opened` chỉ đếm danh sách có ít nhất một lựa chọn. Không diễn giải các số này thành độ phủ nghiệp vụ.

Đã kiểm tra build, typecheck, lint, 9 test unit/integration, 3 test E2E về đăng nhập và điều hướng, cùng hai script kiểm tra bên dưới. Chromium đã mở đủ 194 mục của trang tra cứu. Kiểm tra các tab đang bật trên 116 URL không còn thiếu bằng chứng mở đối với các tab đã ghi nhận trước đó.

- `optionsFile` trỏ tới lần kiểm tra danh sách chi tiết. Tệp `read-audit` vẫn giữ kết quả mở dropdown ban đầu. Dùng lần kiểm tra mới để phân tích lựa chọn. Hãy kiểm tra lại dữ liệu khi đổi quyền, organisation hoặc điều kiện lọc.
- `end_observed` xác nhận đã tới cuối danh sách hiện ra. Với `distinctLabels`, số lượng tính theo tên phân biệt trong bộ nhớ trình duyệt. Hai bản ghi trùng tên có thể được đếm một lần. Tên riêng và nhãn ngoài danh sách phân loại an toàn được lược bỏ. `exhaustive` chỉ xét danh sách đang hiển thị ở trạng thái này, không xác nhận toàn bộ dữ liệu máy chủ.
- `runtimeOnly` nghĩa là đã xác minh đúng một control khi quét nhưng ID tạm không được xuất thành locator. `empty` hoặc `partial` với số đếm bằng 0 không chứng minh danh sách không có dữ liệu. Có thể cần nhập từ khóa hoặc chọn trường cha trước.
- Với `behind_overlay`, xem `parentPagination` nếu có. Dữ liệu đó chỉ áp dụng cho bảng ở trang cha. Không ép click xuyên qua hộp thoại.
- Trong `bindings`, ID hồ sơ, UUID tài khoản và địa chỉ nhân viên chỉ được xử lý trong bộ nhớ. Dùng bản ghi test hợp lệ ở runtime. Các mẫu cần đúng URL, đúng organisation, marker đăng nhập và nội dung hiển thị.

Sau khi build và xác minh phiên, chạy các lệnh sau từ thư mục package để tiếp tục và kiểm tra kết quả.

```powershell
node scripts/read-audit.mjs --records
node scripts/read-audit.mjs --options
node scripts/read-audit.mjs --options --state-gaps
node scripts/read-audit.mjs --options --refine
node scripts/read-audit.mjs --options --left
node scripts/build-automation.mjs --sanitize
node scripts/read-audit.mjs --options --inventory
node scripts/read-audit.mjs --options --empty
node scripts/build-automation.mjs --sanitize
node scripts/check-followup.mjs
node scripts/check-automation.mjs
```

## Kiểm tra trường phụ thuộc ngày 14/12/2026

[Báo cáo mới](dependency-report.json) đối chiếu 61 URL trong [danh sách cố định](dependency-plan.json). Hai nhóm có 14 URL chung. Trường summary tính theo từng nhóm ban đầu. Trường system thống kê trên toàn chỉ mục, bao gồm các mẫu bản ghi và trường phát hiện thêm. QA chỉ đối chiếu atlas cũ.

- Đóng 18 hộp thoại và đọc 25 dropdown bị che. Một dropdown phân trang khác được xác nhận sau khi đóng form tạo tổ chức. Luôn kiểm tra destination trước khi dùng locator trang nền.
- Trên Setup Wizard, chọn Singapore rồi Australia để tải lại Timezone. Hai lần quan sát lần lượt có 1 và 12 lựa chọn. Ở Store Management, chọn South Australia và tìm Ade trong Suburb, chọn một kết quả hợp lệ rồi chờ Postcode.
- Trong form tạo lead, chọn MINI để mở Series / Model, chọn mẫu rồi kiểm tra Year. Không giả định mọi mẫu xe đều có cùng danh sách năm hoặc màu.
- Trên Variable Management, chọn Group trước Mapping Field. Trên WhatsApp, đổi Type có thể mở Touchpoint. Kiểm tra lại lựa chọn cha theo fixture vì nhãn động đã ẩn.
- Ở SSS và WEP, tìm Ade trong các ô đang bật. Kết quả chỉ áp dụng cho truy vấn đó. Không liên kết các ô qua thứ tự giữa hai phiên.
- Xem các tệp trong rows[].files theo từng giai đoạn. Chỉ số step trong samples tính từ 0. Trạng thái clicked ghi nhận thao tác bấm. Luôn kiểm tra lại giá trị đang chọn và trạng thái con. Không dùng dữ liệu sau lọc để xác nhận danh sách đầy đủ.

Các chuỗi availability dùng 1 cho nhãn có thể chọn và 0 cho nhãn bị vô hiệu theo thứ tự quan sát nhãn phân biệt. Không dùng chỉ số làm locator. Với dropdown đang mở, truyền mảng nhãn fixture làm tham số thứ tư cho hàm options trong scripts/follow-options.mjs. Tham số thứ hai là hàm kiểm tra quyền và đúng URL. fixtureMatches trả về enabled, disabled hoặc not_observed theo thứ tự fixture. Nhãn không có trong từ điển an toàn không được xuất. Kiểm tra duplicate, loading và reachedEnd trước khi dùng kết quả.

Scanner bỏ qua tệp giai đoạn đã có, giữ lại bằng chứng gốc. Để tiếp tục khi bị gián đoạn, chạy scripts/read-audit.mjs với --dependencies và từng cờ --overlays, --catalogue, --parents, --recheck, --variants, --reverse --left, --alternate, --country hoặc --vehicle. Dùng --records --record-options riêng cho các mẫu bản ghi. Sau đó chạy scripts/build-automation.mjs, scripts/check-followup.mjs và scripts/check-automation.mjs bằng Node.

### Kết quả và giới hạn

Đã kiểm tra lại 61/61 URL. Trong hai nhóm mục tiêu, còn 4/29 URL thiếu trạng thái và 46/46 URL chưa đủ nhãn. Có 45 URL chứa nhãn đã ẩn. Tier không có lựa chọn ở lần kiểm tra. Hai URL Touchpoints còn thiếu Zalo OA, trang tạo lead còn thiếu màu xe, Lead Type và Lead Score, trang tạo Satisfaction Service Link còn thiếu Dealership. Không xác nhận danh sách rỗng là dữ liệu đầy đủ. Không lưu thay đổi trên CRM.

Trên toàn chỉ mục 194 URL và mẫu URL, còn 12 mục thiếu trạng thái và 58 mục chưa đủ lựa chọn. Hai con số này có giao nhau. Đã kiểm tra hiển thị và bộ lọc của 194 mục, kiểm tra fixture cho trường phụ thuộc và ẩn nhãn, chạy 9 unit test cùng 3 test E2E về xác thực và điều hướng thành công. Không chạy kịch bản lưu dữ liệu nghiệp vụ.
