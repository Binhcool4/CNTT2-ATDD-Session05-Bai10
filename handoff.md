# Handoff cho hai việc còn lại

Việc đổi tiêu đề màn "Đặt phòng" đã hoàn thành trong `starter-booking-app/src/main.jsx`; tiêu đề hiện tại là `Đặt phòng mới`. Hai việc dưới đây chưa làm và nên chạy trong hội thoại riêng.

## Việc 1 - Tìm theo nội dung ở màn "Lịch của tôi"

Lời giao:
"Trong hội thoại mới, chỉ làm việc tìm theo nội dung ở màn Lịch của tôi. Thêm ô tìm, lọc ngay khi gõ, không phân biệt chữ hoa/chữ thường và khi không có kết quả hiển thị đúng `Không tìm thấy lịch phù hợp`. Không sửa luồng hủy lịch hoặc đổi giờ. Chạy build rồi commit riêng."

Điểm bắt đầu:
- `src/MyBookings.jsx`
- Dữ liệu từ `GET /api/bookings?owner=Nam`

Tiêu chí kiểm:
- Gõ từ khóa khớp tiêu đề/lịch thì danh sách lọc tức thì.
- Gõ sai hoa/thường vẫn tìm ra kết quả.
- Chuỗi không khớp hiển thị `Không tìm thấy lịch phù hợp`.
- Xóa ô tìm khôi phục danh sách ban đầu.
- `npm run build` thành công.

## Việc 2 - Hiện số lịch của mỗi phòng theo ngày

Lời giao:
"Trong hội thoại mới, chỉ làm việc hiển thị số lịch của mỗi phòng theo ngày chọn ở màn Phòng họp hoặc Lịch theo phòng. Ngày mặc định là `14/12/2026` (`2026-12-14`). Lịch đã hủy không được đếm. Bổ sung API/UI phù hợp, kiểm dữ liệu và commit riêng."

Điểm bắt đầu:
- `src/RoomSchedule.jsx`
- `GET /api/rooms`
- `GET /api/bookings?roomId=<id>`
- `server/index.js`

Tiêu chí kiểm:
- Mở lần đầu hiển thị ngày `14/12/2026`.
- Ngày `2026-12-14` cho đúng số lịch theo dữ liệu.
- Ngày không có lịch cho số `0`.
- Bản ghi có `cancelled_at` không được đếm.
- `npm run build` thành công.
