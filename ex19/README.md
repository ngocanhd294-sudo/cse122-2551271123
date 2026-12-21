# Bài 19 — Mũi Né – Huyền bí và quyến rũ

## Giới thiệu

Trang giới thiệu đồi cát Mũi Né và bờ biển Hòn Rơm.
Ảnh đồi cát nằm bên trái. Tiêu đề và hai đoạn mô tả nằm bên phải
trong bố cục CSS Grid.

## Cách chạy

Mở `ex19/index.html` bằng trình duyệt hoặc chọn **Open with Live Server**
trong VS Code. Trên Windows, có thể chạy lệnh sau từ thư mục gốc của repository.

```powershell
Start-Process .\ex19\index.html
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Ảnh đồi cát, tiêu đề và hai đoạn mô tả |
| `css/style.css` | Bố cục, màu sắc, responsive và chế độ tối |
| `images/muine.jpg` | Ảnh đồi cát từ bộ tài nguyên đề bài |
| `images/bai19.png` | Ảnh chụp giao diện ở màn hình rộng |

## Thông số thiết kế

| Thành phần | Thiết lập |
|---|---|
| Bố cục màn hình rộng | Hai cột `300px` và `1fr` |
| Ảnh đồi cát | Bo góc `8px`, có `box-shadow` và giữ tỷ lệ ảnh |
| Tiêu đề | `28px`, màu `#C9A227`, có hai lớp `text-shadow` |
| Khung văn bản | Viền `2px dashed #E07B00`, bo góc `8px` |
| Địa danh nhấn mạnh | Phan Thiết và Hòn Rơm được in đậm, màu `#C62828` |
| Màn hình hẹp | Từ `680px` trở xuống, ảnh và chữ xếp thành một cột |
| Chế độ tối | Theo tùy chọn giao diện của hệ thống |

## Kiểm tra giao diện

1. Ở màn hình rộng, kiểm tra ảnh bên trái và hai đoạn mô tả bên phải.
2. Kiểm tra ảnh tải đúng, tiêu đề có bóng và khung chữ có viền cam nét đứt.
3. Thu chiều rộng về `360px` và kiểm tra bố cục một cột không tràn ngang.
4. Chuyển hệ thống sang chế độ tối để kiểm tra màu nền, chữ và từ nhấn mạnh.

## Ảnh chụp giao diện

![Giao diện trang Mũi Né ở màn hình rộng](./images/bai19.png)

## Giới hạn và hướng phát triển

Trang hiện giới thiệu một địa danh với một ảnh từ bộ tài nguyên của đề.
Nếu mở rộng nội dung, có thể bổ sung chú thích và nguồn ảnh cho từng địa điểm.

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản
- **Liên hệ** [GitHub cá nhân](https://github.com/ngocanhd294-sudo)