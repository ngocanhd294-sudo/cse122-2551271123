# Bài 18 – Bông điên điển

## Giới thiệu

Bài thực hành thuộc Chương 3 của học phần CSE122.
Trang giới thiệu bông điên điển trong mùa nước nổi và trình bày
7 đặc sản trong hộp “Hương vị miền Nam”.

## Kỹ thuật sử dụng

- HTML5 với `main` cho nội dung chính và `aside` cho hộp đặc sản.
- CSS Grid chia phần bài viết thành hai cột theo tỉ lệ `2fr 1fr`.
- `p:first-of-type::first-letter` phóng to chữ M ở đầu đoạn thứ nhất.
- `columns: 2` trình bày danh sách đặc sản thành hai cột.
- `@media (max-width: 600px)` chuyển bài viết và danh sách về một cột.

## Cấu trúc thư mục

- `index.html` chứa nội dung của trang.
- `css/style.css` định dạng giao diện và bố cục responsive.
- `images/` chứa ảnh bông điên điển.

## Cách chạy và kiểm tra

1. Mở `index.html` bằng trình duyệt hoặc chọn **Open with Live Server** trong VS Code.
2. Ở cửa sổ rộng, kiểm tra phần chữ bên trái, ảnh bên phải và danh sách đặc sản có hai cột.
3. Thu hẹp vùng hiển thị xuống 600px hoặc nhỏ hơn. Ảnh nằm dưới phần chữ và danh sách chuyển thành một cột.

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản

## Ảnh giao diện

![Giao diện bài viết Bông điên điển trên màn hình rộng](./images/demo.png)