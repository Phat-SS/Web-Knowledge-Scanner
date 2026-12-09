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
