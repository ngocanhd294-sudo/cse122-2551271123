# Bài 14 — 6 kỳ quan thiên nhiên Việt Nam

## Giới thiệu

Trang giới thiệu sáu kỳ quan thiên nhiên Việt Nam gồm Vịnh Hạ Long,
Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long
và Động Phong Nha. Mỗi thẻ có ảnh minh họa, tiêu đề đánh số và mô tả ngắn.

## Cách chạy

Mở `ex14/index.html` bằng trình duyệt hoặc chọn **Open with Live Server**
trong VS Code. Trang cần bật JavaScript để tạo danh sách sáu thẻ.

Trên Windows, có thể mở trang bằng PowerShell từ thư mục gốc của repository.

```powershell
Start-Process .\ex14\index.html
```

## Cấu trúc thư mục

| Đường dẫn       | Nội dung                                            |
| --------------- | --------------------------------------------------- |
| `index.html`    | Tiêu đề trang, đoạn dẫn nhập và vùng chứa danh sách |
| `css/style.css` | Màu sắc, CSS Grid, định dạng ảnh và responsive      |
| `js/script.js`  | Mảng dữ liệu và mã tạo sáu thẻ kỳ quan              |
| `images/`       | Sáu ảnh kỳ quan và ảnh chụp giao diện               |

## Kỹ thuật sử dụng

- JavaScript duyệt mảng đối tượng bằng `forEach()` và tạo một thẻ `<article>` cho mỗi kỳ quan.
- CSS Grid hiển thị ba cột trên màn hình rộng, hai cột từ `768px` trở xuống và một cột từ `480px` trở xuống.
- Ảnh cao `150px`, dùng `object-fit: cover` và có vạch xanh `3px` ở cạnh dưới.
- Dải tiêu đề dùng nền `#2E7D32` và chữ `#FFEB3B`. Đoạn dẫn nhập dùng chữ `#1B5E20` in nghiêng.
- Mỗi ảnh có mô tả `alt` riêng.

## Kiểm tra giao diện

1. Mở trang ở màn hình rộng và kiểm tra đủ sáu thẻ, xếp thành ba cột và hai hàng.
2. Kiểm tra tiêu đề đánh số từ 1 đến 6, ảnh tải đủ và nằm trên phần mô tả.
3. Thu chiều rộng xuống khoảng `600px` để kiểm tra lưới hai cột.
4. Thu tiếp xuống `360px` để kiểm tra lưới một cột và độ vừa vặn của nội dung.

## Ảnh chụp giao diện

![Giao diện trang 6 kỳ quan thiên nhiên Việt Nam](./images/bai14.png)

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản
- **Liên hệ** [GitHub cá nhân](https://github.com/ngocanhd294-sudo)
