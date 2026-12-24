# Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu

Trang hiển thị sáu ảnh danh thắng Việt Nam bằng CSS Grid. Khi rê chuột,
ảnh phóng nhẹ bên trong khung bo góc. Tên địa danh nằm trên lớp phủ
chuyển sắc ở đáy mỗi ảnh.

## Yêu cầu và cách chạy

Dùng trình duyệt hiện đại. Mở `ex23/index.html` trực tiếp hoặc chọn
**Open with Live Server** trong VS Code.

Từ thư mục gốc của repo trên Windows, có thể chạy:

```powershell
Start-Process .\ex23\index.html
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Tiêu đề, sáu thẻ `figure` và chú thích `figcaption` |
| `css/style.css` | Lưới ảnh, lớp phủ, hiệu ứng hover và responsive |
| `images/` | Sáu ảnh JPEG danh thắng dùng trong thư viện |

## Kiểm tra giao diện

| Thao tác | Kết quả mong đợi |
|---|---|
| Mở ở màn hình rộng | Sáu ảnh xếp thành 3 cột và 2 hàng |
| Rê chuột vào một ảnh rồi đưa chuột ra | Ảnh phóng lên `1.12` rồi trở về `1.02`. Khung và chú thích giữ nguyên vị trí. |
| Thu chiều rộng về `600px`, rồi `360px` | Lưới chuyển từ 2 cột xuống 1 cột |
| Bật tùy chọn giảm chuyển động | Hiệu ứng phóng khi rê chuột được tắt |
| Bật giao diện tối của hệ thống | Nền và màu chữ đổi theo chế độ tối |

## Ảnh demo

![Thư viện sáu ảnh danh thắng với bố cục ba cột ở màn hình rộng](./images/bai23.png)

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản