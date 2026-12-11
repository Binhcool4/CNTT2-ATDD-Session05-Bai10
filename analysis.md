# Phân tích tách ba việc

## Ba việc đã chốt

| Việc | Điều đã chốt |
|---|---|
| Tìm trong "Lịch của tôi" | Có ô tìm, lọc ngay khi gõ, không phân biệt hoa thường, không khớp hiển thị `Không tìm thấy lịch phù hợp`. |
| Đếm lịch theo phòng | Hiển thị số lịch của mỗi phòng trong ngày chọn; lịch hủy không được đếm; mặc định `14/12/2026` (`2026-12-14`). |
| Đổi tiêu đề màn Đặt phòng | Tiêu đề màn là `Đặt phòng mới`; giao diện đặt phòng khác không đổi. |

Yêu cầu của chị Linh là ràng buộc bắt buộc. Hai quy tắc quan trọng: lịch hủy không được đếm và câu không tìm thấy phải là `Không tìm thấy lịch phù hợp`.

## Hai cách tổ chức hội thoại

### Cách 1: Một hội thoại cho một việc

Tạo ba hội thoại riêng: tìm lịch, đếm lịch theo phòng/ngày, đổi tiêu đề.

| Tiêu chí | Đánh giá |
|---|---|
| Dễ kiểm | Tốt nhất: mỗi diff chỉ phục vụ một tiêu chí và dễ chạy build/test. |
| Dễ bỏ một việc | Tốt nhất: có thể dừng hoặc revert bằng commit riêng, không ảnh hưởng phần còn lại. |
| Số lần giải thích lại | Cao: phải gửi lại ngữ cảnh, tệp liên quan và tiêu chí cho từng hội thoại. |
| Nguy cơ lẫn việc | Thấp: phạm vi nhỏ và ngữ cảnh rõ ràng. |

### Cách 2: Một hội thoại chính kèm checklist ba mục

Theo dõi ba mục trong cùng một hội thoại, làm từng mục và đánh dấu hoàn thành.

| Tiêu chí | Đánh giá |
|---|---|
| Dễ kiểm | Khá: có checklist riêng, nhưng diff có thể lẫn nếu không commit từng mục. |
| Dễ bỏ một việc | Khá: vẫn bỏ được một mục nếu commit riêng, nhưng dễ giữ thay đổi dở dang khác. |
| Số lần giải thích lại | Thấp: ngữ cảnh chung được giữ nguyên trong hội thoại. |
| Nguy cơ lẫn việc | Cao hơn: các yêu cầu dễ đan xen; cần quy tắc kiểm và commit ngay sau từng mục. |

## Cách chọn

Chọn **Cách 1: một hội thoại cho một việc**. Cách này phù hợp nhất vì đề bài yêu cầu mỗi việc kiểm và commit riêng, đồng thời giảm nguy cơ lẫn yêu cầu của ba luồng.

## Lời giao cho từng việc

### Hội thoại 1 - Tìm lịch

"Trong hội thoại mới, chỉ làm việc tìm theo nội dung ở màn Lịch của tôi. Thêm ô tìm, lọc ngay khi gõ, bỏ qua phân biệt chữ hoa/chữ thường, và khi không có kết quả hiển thị đúng `Không tìm thấy lịch phù hợp`. Không sửa hủy lịch hoặc đổi giờ. Chạy build rồi commit riêng."

### Hội thoại 2 - Đếm lịch theo phòng

"Trong hội thoại mới, chỉ làm việc hiển thị số lịch của mỗi phòng trong ngày chọn ở màn Phòng họp hoặc Lịch theo phòng. Ngày mặc định là 14/12/2026. Lịch đã hủy không được đếm. Thêm kiểm tra UI/API và commit riêng."

### Hội thoại 3 - Đổi tiêu đề

"Trong hội thoại mới, chỉ đổi tiêu đề màn Đặt phòng thành `Đặt phòng mới`. Không đổi tiêu đề hoặc nội dung các màn khác. Chạy build rồi commit riêng."
