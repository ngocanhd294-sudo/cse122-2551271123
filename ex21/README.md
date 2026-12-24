# Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu

Trang mô phỏng hệ thống bài tập Lập trình Web với bốn vùng gồm banner,
menu chuyên mục, nội dung chính và quảng cáo. CSS Grid Areas xác định vị trí
của từng vùng. Các liên kết nội trang trong menu dùng CSS `:target`
để hiển thị chuyên mục được chọn.

## Cách chạy

Mở `ex21/index.html` bằng trình duyệt hoặc chọn **Open with Live Server**
trong VS Code. Trên Windows có thể mở trang từ thư mục gốc của repository
bằng PowerShell.

```powershell
Start-Process .\ex21\index.html
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Bốn vùng giao diện và các liên kết chuyên mục |
| `css/style.css` | Grid Areas, màu sắc, responsive và chế độ tối |
| `images/LogoTT.gif` | Logo gốc `96 × 96 px` |
| `images/Nen_banner.jpg` | Ảnh nền banner gốc `760 × 96 px` |
| `images/Qcao01.gif` | Ảnh quảng cáo thứ nhất `130 × 180 px` |
| `images/Qcao02.gif` | Ảnh quảng cáo thứ hai `136 × 210 px` |
| `images/bai21.png` | Ảnh chụp giao diện desktop |

## Thông số giao diện

| Vùng | Thiết lập |
|---|---|
| Banner | Vùng `banner` phủ ba cột, nền `#C62828` kết hợp ảnh nền |
| Menu | Vùng `menu` rộng `200px`, chuyển màu từ `#C62828` đến `#8E0000` |
| Nội dung | Vùng `main` co giãn, hộp menu con nền `#FFE082`, khung chữ viền `#E0E0E0` |
| Quảng cáo | Vùng `qc` rộng `160px`, hai ảnh xếp dọc |
| Màn hình hẹp | Từ `720px` trở xuống, bốn vùng xếp thành một cột |

## Kiểm tra giao diện

1. Mở trang ở màn hình rộng. Kiểm tra banner phủ ngang và hai quảng cáo xếp dọc.
2. Bấm lần lượt bốn mục menu và kiểm tra nội dung ở giữa thay đổi.
3. Quay lại mục HTML rồi bấm từng liên kết trong hộp vàng.
4. Dùng Tab để kiểm tra viền focus và Enter để mở liên kết.
5. Thu viewport còn `360px`. Kiểm tra thứ tự banner, menu, nội dung, quảng cáo.
6. Bật chế độ tối của hệ thống và kiểm tra màu chữ, nền, viền.

## Ảnh chụp giao diện

![Bố cục cổng thông tin Lập trình Web ở màn hình rộng](./images/bai21.png)

## Giới hạn và hướng phát triển

Nội dung ba chuyên mục ngoài HTML hiện là phần giới thiệu ngắn.
Có thể bổ sung bài tập thực hành riêng vào từng chuyên mục.

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản
- **Liên hệ** [GitHub cá nhân](https://github.com/ngocanhd294-sudo)