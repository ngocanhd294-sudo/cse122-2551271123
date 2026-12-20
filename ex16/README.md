# Bài 16 — Danh sách việc cần làm

## Giới thiệu

Ứng dụng cho phép thêm, xoá và đánh dấu hoàn thành công việc ngay trên trang.
Bộ đếm cuối danh sách tự cập nhật sau mỗi thao tác. Khi mở trang, có ba việc
mẫu và hai việc chưa hoàn thành.

## Cách chạy

Mở `ex16/index.html` bằng trình duyệt hoặc chọn **Open with Live Server**
trong VS Code. Trên Windows, có thể mở bằng PowerShell từ thư mục gốc của repo.

```powershell
Start-Process .\ex16\index.html
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Tiêu đề, biểu mẫu, danh sách và chân trang |
| `css/style.css` | Màu sắc, trạng thái hoàn thành và bố cục responsive |
| `js/script.js` | Quản lý mảng công việc, thao tác DOM và cập nhật bộ đếm |

## Cách sử dụng

- Nhập tên việc rồi nhấn Enter hoặc bấm **Thêm**.
- Bấm ô đánh dấu hoặc tên việc để bật hoặc tắt trạng thái hoàn thành.
- Bấm **Xoá** để bỏ việc khỏi danh sách.
- Xem số việc chưa hoàn thành ở cuối khung ứng dụng.

## Kỹ thuật sử dụng

- Mỗi đối tượng trong mảng công việc có `title` và `done`.
- `event.preventDefault()` giữ trang khi gửi biểu mẫu.
- CSS dùng lớp `.done` để gạch ngang và đổi màu tên việc đã hoàn thành.
- `filter()` đếm số việc chưa hoàn thành sau khi thêm, xoá hoặc đánh dấu.
- Dữ liệu được giữ trong bộ nhớ của trang. Khi tải lại, danh sách quay về dữ liệu mẫu.

## Kiểm tra chức năng

| Thao tác | Kết quả mong đợi |
|---|---|
| Mở trang | Có 3 việc mẫu, bộ đếm hiển thị còn 2 việc |
| Nhập việc mới và nhấn Enter | Thêm việc, xóa nội dung ô nhập, bộ đếm tăng 1 |
| Bấm vào tên việc chưa hoàn thành | Ô đổi màu tím, chữ gạch ngang, bộ đếm giảm 1 |
| Bấm lại vào ô đánh dấu | Bỏ trạng thái hoàn thành, bộ đếm tăng 1 |
| Xoá một việc đã hoàn thành | Việc biến mất, số việc chưa hoàn thành giữ nguyên |
| Xoá một việc chưa hoàn thành | Việc biến mất, bộ đếm giảm 1 |
| Nhập toàn dấu cách | Báo lỗi và giữ nguyên danh sách |
| Thu màn hình xuống 360px | Ô nhập, nút Thêm và từng dòng công việc nằm gọn trong khung |

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản