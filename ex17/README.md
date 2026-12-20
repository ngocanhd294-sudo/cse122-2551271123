# Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript

## Giới thiệu

Biểu mẫu đăng ký gồm họ tên, email, mật khẩu và xác nhận mật khẩu.
JavaScript kiểm tra dữ liệu khi người dùng gõ và khi bấm Đăng ký.
Kết quả kiểm tra xuất hiện ngay dưới từng ô bằng cả chữ, ký hiệu và màu sắc.

## Cách chạy

Mở `ex17/index.html` bằng trình duyệt hoặc chọn **Open with Live Server** trong VS Code.
Trên Windows, có thể dùng PowerShell từ thư mục gốc của repository.

```powershell
Start-Process .\ex17\index.html
```

## Cấu trúc thư mục

| Tệp | Nội dung |
|---|---|
| `index.html` | Biểu mẫu, nhãn và vùng thông báo từng trường |
| `css/style.css` | Giao diện, trạng thái hợp lệ hoặc lỗi, responsive |
| `js/script.js` | Quy tắc kiểm tra và xử lý sự kiện `input`, `submit` |

## Quy tắc kiểm tra

- Họ tên có ít nhất 2 ký tự sau khi bỏ khoảng trắng đầu và cuối.
- Email phải có dạng hợp lệ, ví dụ `an.nv@tlu.edu.vn`.
- Mật khẩu có ít nhất 6 ký tự.
- Xác nhận mật khẩu có nội dung và khớp chính xác với mật khẩu.
- Khi dữ liệu hợp lệ, ứng dụng hiện thông báo xác nhận tại chỗ.

## Ca kiểm tra

| Thao tác | Kết quả mong đợi |
|---|---|
| Bấm Đăng ký khi tất cả ô trống | Cả bốn ô báo lỗi, con trỏ chuyển vào ô họ tên |
| Nhập họ tên `A` | Báo cần ít nhất 2 ký tự |
| Đổi email từ `an.nv@` thành `an.nv@tlu.edu.vn` | Trạng thái đổi từ đỏ sang xanh ngay khi gõ |
| Nhập mật khẩu `abc12` | Báo mật khẩu cần ít nhất 6 ký tự |
| Nhập mật khẩu `abc123`, xác nhận `abc124` | Báo mật khẩu xác nhận không khớp |
| Sửa xác nhận thành `abc123`, sau đó đổi mật khẩu thành `abc456` | Ô xác nhận được kiểm tra lại và báo không khớp |
| Điền hợp lệ cả bốn ô rồi bấm Đăng ký | Hiện “Dữ liệu hợp lệ”, trang không tải lại |
| Thu màn hình về 360px | Form, các ô nhập và nút vừa chiều rộng màn hình |

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản