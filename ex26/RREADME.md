# Bài 26 — Form đăng ký CLB Lập trình Web

## Giới thiệu

Biểu mẫu gồm họ tên, mã sinh viên, email, lớp, kỹ năng yêu thích,
mục tiêu tham gia và ô cam kết. Khi gửi dữ liệu hợp lệ, trang hiển thị
thông báo đăng ký ngay dưới form. Đây là bài thực hành phía trình duyệt.

## Yêu cầu và cách chạy

Dùng trình duyệt hiện đại có kết nối Internet để tải Bootstrap
6.0.0-alpha.2 từ jsDelivr. Mở `ex26/index.html` bằng **Open with Live Server**
trong VS Code.

## Cấu trúc thư mục

| Tệp | Nội dung |
|---|---|
| `index.html` | Card đăng ký, các trường nhập và vùng hiển thị kết quả |
| `css/style.css` | Giới hạn chiều rộng card |
| `js/script.js` | Kiểm tra form, hiển thị và ẩn xác nhận |

## Kiểm tra

| Thao tác | Kết quả mong đợi |
|---|---|
| Gửi khi bỏ trống họ tên hoặc mã sinh viên | Trình duyệt yêu cầu điền ô còn thiếu |
| Nhập email sai định dạng | Form chặn gửi và báo trường email |
| Bỏ chọn ô cam kết rồi gửi | Form chặn gửi |
| Điền hợp lệ, chọn kỹ năng rồi gửi | Hộp xanh hiện đúng họ tên, mã sinh viên, lớp và kỹ năng |
| Bấm Nhập lại | Hộp xác nhận ẩn, lựa chọn mặc định trở lại |
| Xem ở 360px | Các ô nhập xếp một cột, nhóm radio có thể xuống dòng |
| Xem ở 768px trở lên | Hai hàng đầu có hai cột |

## Nguồn tham khảo

- [Bootstrap 6 — Form Field](https://getbootstrap.com/docs/6.0/forms/field/)
- [Bootstrap 6 — Validation](https://getbootstrap.com/docs/6.0/forms/validation/)
- Nội dung và bố cục theo đề Bài 26 của học phần CSE122.

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản