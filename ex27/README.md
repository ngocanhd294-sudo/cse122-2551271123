# Bài 27 — Trang sản phẩm du lịch với Card, Modal và Accordion

## Giới thiệu

Trang **Danh lam thắng cảnh** giới thiệu Hang Sơn Đoòng, Đồng bằng sông Cửu
Long và Động Phong Nha. Mỗi địa danh có một thẻ ảnh, mô tả và nút **Chi tiết**.
Ba nút dùng chung một hộp thoại Bootstrap. Phần Accordion bên dưới trình
bày kinh nghiệm du lịch và chi phí dự kiến.

## Yêu cầu và cách chạy

Dùng trình duyệt hiện đại và có kết nối Internet để tải Bootstrap
6.0.0-alpha.2 từ jsDelivr. Mở trực tiếp `ex27/index.html` hoặc chọn
**Open with Live Server** trong VS Code.

Từ thư mục gốc của repository trên Windows, có thể chạy lệnh sau.

```powershell
Start-Process .\ex27\index.html
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Ba thẻ địa danh, Accordion, hộp thoại `<dialog>` và mã JavaScript cập nhật nội dung hộp thoại |
| `css/style.css` | Ảnh trong thẻ có chiều cao `175px` và dùng `object-fit: cover` |
| `images/` | Ba ảnh địa danh dùng lại từ `ex14/images/` và hai ảnh chụp giao diện |

## Kiểm tra responsive

| Chiều rộng vùng hiển thị | Kết quả | Kích thước đã thử trên Chromium |
| --- | --- | --- |
| Dưới `576px` | Một cột | `320px`, `375px`, `575px` |
| Từ `576px` đến dưới `1024px` | Hai cột | `576px`, `1023px` |
| Từ `1024px` trở lên | Ba cột | `1024px`, `1280px` |

Lưới dùng `sm:col-6` và `lg:col-4`. Ở các kích thước đã thử, trang
không tràn ngang và các nút **Chi tiết** thẳng hàng trong cùng một hàng thẻ.

## Kiểm tra giao diện

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Bấm lần lượt ba nút **Chi tiết** | Hộp thoại hiện đúng tên và mô tả của địa danh vừa chọn |
| Bấm **Đóng**, dấu **×** hoặc phím `Esc` | Hộp thoại đóng và focus trở về nút đã mở |
| Mở trang lần đầu | Mục **Kinh nghiệm du lịch** mở sẵn |
| Mở mục **Chi phí dự kiến** | Mục **Kinh nghiệm du lịch** tự thu gọn |

## Ảnh demo

**Màn hình máy tính — 1280 px**

![Ba thẻ địa danh xếp ngang trên màn hình máy tính](./images/demo-desktop.png)

**Màn hình điện thoại — 390 px**

![Ba thẻ địa danh xếp thành một cột trên màn hình điện thoại](./images/demo-mobile.png)

## Nguồn tham khảo

- [Bootstrap 6 — Dialog](https://getbootstrap.com/docs/6.0/components/dialog/)
- [Bootstrap 6 — Accordion](https://getbootstrap.com/docs/6.0/components/accordion/)

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản