# Bài 30 — Bảng điều khiển quản trị Admin Dashboard

## Giới thiệu

Trang **CSE.TLU Admin** hiển thị tổng quan học phần Web. Bên trái là menu
điều hướng. Khu vực chính gồm bốn thẻ **Sinh viên**, **Đã nộp**, **Chưa nộp**
và **Điểm TB**, cùng danh sách tiến độ của bốn chương.

Menu dẫn tới các phần tương ứng trong dashboard. Nút **+ Thêm bài tập**
là thành phần giao diện minh họa của bài thực hành.

## Yêu cầu và cách chạy

Dùng trình duyệt hiện đại và có Internet để tải Bootstrap 6.0.0-alpha.2
từ jsDelivr. Mở `ex30/index.html` trực tiếp hoặc chọn **Open with Live Server**
trong VS Code.

Từ thư mục gốc của repository trên Windows, có thể chạy lệnh sau.

```powershell
Start-Process .\ex30\index.html
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Sidebar, tiêu đề, bốn thẻ thống kê và danh sách tiến độ chương |
| `css/style.css` | Chiều rộng sidebar, kích thước và tỷ lệ thanh tiến độ, bố cục màn hình hẹp |
| `images/` | Hai ảnh chụp dùng trong README |

## Kiểm tra responsive

| Chiều rộng vùng hiển thị | Kết quả | Kích thước đã thử trên Chromium |
| --- | --- | --- |
| Dưới `768px` | Menu xếp trên nội dung, bốn thẻ xếp dọc | `320px`, `375px`, `576px`, `767px` |
| Từ `768px` trở lên | Sidebar bên trái rộng `230px`, bốn thẻ cùng hàng | `768px`, `1024px`, `1280px` |

Các độ rộng đã thử hiển thị đủ nội dung và không tràn ngang. Khi thiếu
chỗ trên điện thoại, huy hiệu chương có thể xuống dòng và vẫn căn phải.

## Kiểm tra giao diện

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang | Mục **Tổng quan** nổi bật và bốn chỉ số là `128`, `96`, `32`, `7.8` |
| Quan sát các thanh tiến độ | Cùng cao `6px`, lần lượt đạt `80%`, `75%`, `25%`, `78%` |
| Quan sát danh sách chương | Huy hiệu theo thứ tự **Hoàn thành 100%**, **Đang học 85%**, **Đang học 70%**, **Mới mở 50%** |
| Chọn **Báo cáo** trong menu | Trình duyệt chuyển đến khối **Tiến độ theo chương** |

## Ảnh demo

**Màn hình máy tính**

![Dashboard với sidebar bên trái, bốn thẻ chỉ số cùng hàng và danh sách tiến độ chương](./images/demo-desktop-30.png)

**Màn hình điện thoại**

![Dashboard trên điện thoại với menu phía trên và bốn thẻ chỉ số xếp dọc](./images/demo-mobile-30.png)

## Nguồn tham khảo

- [Bootstrap 6 — Grid](https://getbootstrap.com/docs/6.0/layout/grid/)
- [Bootstrap 6 — Progress](https://getbootstrap.com/docs/6.0/components/progress/)
- [Bootstrap 6 — List group](https://getbootstrap.com/docs/6.0/components/list-group/)

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản