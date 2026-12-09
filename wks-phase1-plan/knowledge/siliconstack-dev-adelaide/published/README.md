# CRM-Dev · Adelaide Mini Garage

Bản KB dùng khi clone repo. [Mục lục atlas](atlas/index.json) sắp xếp trang theo thứ tự quét. [Danh sách route](atlas/routes.json) và [các lần mở tab mới](atlas/new-tabs.json) ghi nhận điều hướng. [Độ phủ](atlas/coverage.json) cho biết phần đã quan sát.

## Các luồng đã kiểm tra chi tiết

- [Đăng nhập và chọn organisation](atlas/01-login.json)
- [Communication Hub, bộ lọc, Templates và Payment Request](atlas/communication-hub.json)
- [Customer Search và chín tiêu chí tìm kiếm](atlas/customer-search-criteria.json)
- [Hồ sơ khách hàng, Vehicles và điều kiện bật Save khi thêm xe](atlas/customer-search-detail.json)
- [Transient Customer](atlas/transient-customer.json)
- [Các điều khiển cần chọn bản ghi](atlas/record-followup.json)

## Tra cứu theo trang

1. Login — [1](atlas/01-login.json)
2. Dashboard — [1](atlas/02-0.json), [2](atlas/02-1.json), [3](atlas/02-2.json), [4](atlas/02-3.json)
3. Communication Hub — [1](atlas/03-0.json)
4. Customer Search — [1](atlas/04-0.json)
5. Transient Customer — [1](atlas/05-0.json)
6. Campaign Gallery — [1](atlas/06-0.json)
7. Campaign Manager — [1](atlas/07-0.json)
8. Campaign Calendar — [1](atlas/08-0.json)
9. Campaign Pipeline — [1](atlas/09-0.json)
10. List Builder — [1](atlas/10-0.json)
11. Templates — [1](atlas/11-0.json)
12. Automation / Touchpoints — [1](atlas/12-0.json)
13. Leads — [1](atlas/13-0.json)
14. Teleservice / Ticket Review — [1](atlas/14-0.json)
15. Teleservice Report — [1](atlas/15-0.json)
16. Task Management — [1](atlas/16-0.json)
17. Review Management — [1](atlas/17-0.json)
18. Organisation Report — [1](atlas/18-0.json)
19. Global Reports — [1](atlas/19-0.json)
20. Call Centre — [1](atlas/20-0.json)
21. Organisation Settings — [1](atlas/21-0.json)
22. Global Settings — [1](atlas/22-0.json)

## Dùng snapshot với scanner

Trỏ trình đọc KB vào tệp [current](current) trong thư mục này. [Index YAML](runs/741375c3-40db-4a2f-8eb9-035d05303561-6c1dba03-6f97-4754-b597-65d313ab5286/index.yaml) và [báo cáo của lần quét](runs/741375c3-40db-4a2f-8eb9-035d05303561-6c1dba03-6f97-4754-b597-65d313ab5286/report.yaml) thuộc cùng một revision. Atlas JSON có thêm kết quả kiểm tra thủ công sau lần tạo snapshot.

URL chứa `{id}` là mẫu đường dẫn. Khi chạy lại thao tác, lấy ID từ bản ghi được phép xem. `[redacted]` biểu thị văn bản đã lược bỏ; `filled` trong các ca thử cho biết trường có giá trị. Với locator theo vị trí, xác minh lại phần tử trên giao diện hiện hành. Trạng thái nút và số dòng phản ánh thời điểm quét.

## Tra cứu trang đã gom và quét bù

[Mục lục theo trang](atlas/page-groups.json) gom đường dẫn trùng, mẫu ID bản ghi và các cách sắp xếp tham số truy vấn. Mỗi trang giữ riêng từng biến thể tab, view hoặc preset. `qaPages` trỏ đến bằng chứng YAML của QA, `atlasFiles` trỏ đến kết quả khảo sát bổ sung và `pilotStates` đếm trạng thái đã lưu của super-admin. Một trạng thái đã lưu vẫn có thể thiếu locator hoặc thao tác chưa được kiểm chứng.

Tại thư mục `wks-phase1-plan`, chạy `npm run build` rồi `node scripts/sync-page-groups.mjs` để cập nhật mục lục từ atlas và snapshot pilot cục bộ. Danh sách `missingPilotRoutesInScope` chỉ chứa URL cụ thể trong policy hiện hành đã có bằng chứng trong atlas và còn thiếu snapshot pilot.

Chạy `node --env-file-if-exists=.env scripts/sync-page-groups.mjs --scan` để dùng lại phiên hoặc đăng nhập tự động bằng `WKS_EMAIL` và `WKS_PASSWORD`. Lệnh quét thụ động danh sách thiếu và cập nhật mục lục sau khi scanner lưu revision mới. Git nhận mục lục cùng các tham chiếu đã công bố. Cấu hình local, secret, phiên đăng nhập và snapshot pilot thô nằm trong các đường dẫn được Git bỏ qua.

Lượt [quét bù 5 URL của super-admin](atlas/pilot-gap-scan.json) ghi URL yêu cầu, URL thực tế và số phần tử quan sát được. Trường `pilotRedirect` trong mục lục liên kết đường dẫn chuyển hướng với trạng thái đích. Để kiểm tra đăng nhập mới vào Adelaide Mini Garage, chạy `node --env-file=../wks-phase1-plan.env scripts/crm-login.mjs auto` tại thư mục `wks-phase1-plan`. Lệnh quét bù cũng nhận cùng tùy chọn `--env-file` khi thông tin đăng nhập nằm ở thư mục cha.

[Đợt quét bổ sung theo thành phần](atlas/partial-components.json) đối chiếu 5 trạng thái gốc với giao diện đang hiển thị. Mỗi locator trong `verified` và `additionalControls` đã khớp duy nhất đúng DOM node khi kiểm tra. `unresolved` đếm node hiện tại trong nhóm còn mơ hồ. Số node của một nhóm có thể thay đổi khi dữ liệu tải xong. Thông tin canvas, custom element và số lựa chọn dropdown chỉ phản ánh phần trình duyệt quan sát được. Xem `componentScan` trong mục lục để tra theo biến thể URL.

Dropdown tỉnh trên hai biến thể Dashboard dùng trường combobox của thẻ *Lead Acquisition by Location*. Scanner mở danh sách, đối chiếu listbox bằng `aria-controls`, ghi các lựa chọn địa lý trong `dashboardOptions` rồi đóng bằng Escape. Mục lục hiển thị `dashboardOptionCount`. Với các phần tử còn trùng, `ambiguousGroups` ghi nhóm gốc, vai trò, vùng giao diện và số node nhìn thấy để đối chiếu lần sau.

[Mức độ bao phủ Adelaide](atlas/adelaide-scope.json) đối chiếu từng đường dẫn gốc trong cấu hình và từng biến thể URL đã biết trong phạm vi đó. Báo cáo tách snapshot super-admin, chuyển hướng đã thấy và mẫu trang chỉ có bằng chứng QA. Mỗi trạng thái pilot gần nhất có số phần tử, số locator đã xác minh và danh sách điều khiển có nhãn giao diện được phép công bố. Các mẫu URL dùng chung cho nhiều bản ghi.

Trong [lượt đối chiếu các phần tử mơ hồ](atlas/partial-components.json), `ambiguityReview.groups` giữ số node ở lần trước và số node quan sát lại. `individual` chứa locator khớp riêng từng node. `ownerLocator` định vị điều khiển tiếp nhận thao tác khi kiểm chứng được. `groupOnly` chứa selector khớp đúng tập node, thích hợp cho kiểm kê. `unresolved` lưu các node còn thiếu bằng chứng định danh. Mục lục tổng hợp ba loại kết quả theo URL. Số lượng thông báo và node hiển thị có thể thay đổi giữa các lượt đo.

Lượt rà soát tiếp theo xuất phát từ 66 phần tử còn mơ hồ ở lần đối chiếu trước. Trên hai Dashboard, tiêu đề cột xác định điều khiển sắp xếp và tiêu đề thẻ báo cáo xác định dòng *No Data*. Trên trang tạo lead, scanner dùng nhãn trường và các trường lân cận để phân biệt các nút xóa Email, Phone Number và Address. Các locator thao tác được kiểm tra bằng cách so khớp với đúng phần tử DOM tại thời điểm quét.

Để tra các phần tử chỉ xác minh được theo nhóm, xem `componentScan.ambiguityReview.groupOnlyDetails` trong [mục lục](atlas/page-groups.json). Hai Dashboard có nhóm vùng tab, tiêu đề biểu đồ, canvas và biểu tượng thông báo. Trang tạo lead có nhóm biểu tượng trong điều khiển menu ngày. Trang thêm mẫu marketing có nhóm biểu tượng trạng thái và nhóm nút đóng thông báo. Mỗi selector trong danh sách này nhận diện cả tập phần tử. Số thông báo phản ánh từng thời điểm quan sát.
