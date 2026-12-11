# Nhật ký tương tác AI

## 1. Lời giao đã dùng

| Lần | Lời giao (nguyên văn) | Agent kết luận/thực hiện | Kiểm tra |
|---|---|---|---|
| 1 | "Xem đề bài này, bạn xem và hoàn thiện giúp tôi" | Đọc `chat-log.md`, tách ba việc, phân tích hai cách tổ chức hội thoại và soạn tài liệu handoff. | Đối chiếu lại ba yêu cầu gốc; kiểm tra không sót điều kiện hủy lịch, ngày mặc định và thông báo tìm kiếm. |
| 2 | "Nhận xét ... repo thiếu sản phẩm mã nguồn starter-booking-app, thiếu ai-log.md và evidence/" | Bổ sung mã nguồn ứng dụng, nhật ký AI và thư mục bằng chứng vào bài nộp. | Kiểm tra thư mục, build ứng dụng và ghi kết quả API. |

## 2. Chỗ agent làm lệch hoặc làm thiếu

- Lệch: lần đầu chỉ tạo tài liệu trong thư mục `docs`; chưa mang sản phẩm mã nguồn và bằng chứng vào bài nộp.
- Phát hiện: đối chiếu phản hồi chấm bài với cấu trúc thư mục thực tế.
- Đã xử lý: sao chép mã nguồn `starter-booking-app` vào bài nộp, tạo `ai-log.md`, tạo thư mục `evidence/` và xác minh build/API.

## 3. Quyết định triển khai

- Chọn cách tổ chức một hội thoại cho một việc để tối đa hóa khả năng kiểm và commit riêng.
- Chọn việc "đổi tiêu đề màn Đặt phòng" để làm hoàn chỉnh trước.
- Không đồng thời thực hiện hai việc còn lại vì đề bài yêu cầu làm một việc, đồng thời để chúng ở handoff.
