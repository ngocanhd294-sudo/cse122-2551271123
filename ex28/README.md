# Bài 28 — Trình chiếu ảnh Carousel và Tabs

## Giới thiệu

Trang **Khám phá điểm đến** trình chiếu ba ảnh Vịnh Hạ Long, Hang Sơn Đoòng
và Thác Bản Giốc. Bên dưới là ba tab **Giới thiệu**, **Lịch trình** và **Chi phí**.
Trang mở ở ảnh Vịnh Hạ Long và tab Giới thiệu. Người xem tự chuyển ảnh bằng
nút điều khiển, chấm chỉ mục hoặc thao tác vuốt.

## Yêu cầu và cách chạy

Dùng trình duyệt hiện đại, bật JavaScript và có Internet để tải Bootstrap
6.0.0-alpha.2 từ jsDelivr. Mở `ex28/index.html` bằng **Open with Live Server**.

Trên Windows, có thể mở trang từ thư mục gốc của repository.

```powershell
Start-Process .\ex28\index.html
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Carousel, chú thích ảnh, ba tab và đoạn JS khởi tạo Carousel |
| `css/style.css` | Khung rộng tối đa `980px`, ảnh cao `360px`, điều chỉnh khoảng đệm trên màn hình hẹp |
| `images/` | Ba ảnh danh thắng từ Bài 14 và hai ảnh chụp giao diện |

## Kiểm tra responsive

| Chiều rộng đã thử | Kết quả trên Chromium |
| --- | --- |
| `320px`, `390px`, `575px` | Chú thích và ba tab nằm trong khung. Có thể vuốt ảnh trên màn hình cảm ứng. |
| `768px`, `980px`, `1280px` | Khung nằm giữa trang, rộng tối đa `980px`. |

Ở cả sáu độ rộng, trang không tràn ngang. Ảnh cao `360px` và dùng
`object-fit: cover` để giữ tỉ lệ ảnh khi cắt vừa khung.

## Kiểm tra giao diện

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang | Hiện ảnh Vịnh Hạ Long, chấm đầu tiên được chọn và tab Giới thiệu mở sẵn |
| Bấm **Trước**, **Tiếp** hoặc một chấm chỉ mục | Ảnh và trạng thái chấm cập nhật đồng bộ. Hai nút chuyển tiếp quay vòng ở hai đầu. |
| Vuốt ảnh trên màn hình cảm ứng | Ảnh đổi và chấm tương ứng được chọn |
| Chọn **Lịch trình** hoặc **Chi phí** | Chỉ hiện nội dung của tab vừa chọn |
| Đưa focus vào một tab rồi bấm phím mũi tên | Chuyển focus và nội dung sang tab kế bên |

## Ảnh demo

**Màn hình máy tính**

![Carousel trên máy tính với ảnh Vịnh Hạ Long và tab Giới thiệu](./images/demo-desktop-28.png)

**Màn hình điện thoại**

![Carousel và ba tab trên màn hình điện thoại](./images/demo-mobile-28.png)

## Nguồn tham khảo

- Ảnh địa danh lấy từ `ex14/images/` trong cùng repository.
- [Bootstrap 6 — Carousel](https://getbootstrap.com/docs/6.0/components/carousel/)
- [Bootstrap 6 — Tab](https://getbootstrap.com/docs/6.0/components/tab/)

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản