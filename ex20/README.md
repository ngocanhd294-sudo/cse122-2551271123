# Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 và SVG Filter

## Giới thiệu

Trang minh họa 13 hiệu ứng trên ảnh hoa hồng. Khi mở trang, ảnh hiển thị ở chế độ **Gray**. Bấm một nút để thay hiệu ứng và đánh dấu nút đang chọn. Dòng chữ “Special For You” dùng màu chuyển sắc vàng.

## Cách chạy

Mở `ex20/index.html` trực tiếp bằng trình duyệt hoặc mở bằng **Live Server** trong VS Code.

Để tải mã nguồn về máy, chạy:

```bash
git clone https://github.com/ngocanhd294-sudo/cse122-2551271123.git
```

## Cấu trúc thư mục

| Tệp | Nội dung |
|---|---|
| `index.html` | Ảnh, chú thích, 13 nút và bộ lọc SVG cho hiệu ứng Wave |
| `css/style.css` | Giao diện, hiệu ứng ảnh, trạng thái nút và responsive |
| `js/main.js` | Đổi lớp hiệu ứng và cập nhật `aria-pressed` |
| `images/hoahong.gif` | Ảnh hoa hồng dùng để thử hiệu ứng |
| `images/favicon.svg` | Biểu tượng tab trình duyệt |
| `images/demo.png` | Ảnh minh họa giao diện từ bản mẫu |

## Hiệu ứng và kỹ thuật

| Nhóm | Nút | Cách thực hiện |
|---|---|---|
| Màu sắc | Gray, Xray, Invert | Dùng `grayscale()` và `invert()` |
| Lật ảnh | FlipH, FlipV | Dùng `scaleX(-1)` hoặc `scaleY(-1)` |
| Ánh sáng và bóng | Glow, Shadow, Bold Shadow, DropShadow | Đổi màu, độ lệch và độ mờ trong `drop-shadow()` |
| Làm mờ và độ trong suốt | Blur, Alpha | Dùng `blur(3px)` hoặc `opacity(0.4)` |
| Biến dạng và che viền ảnh | Wave, Mask | Wave dùng `feTurbulence` và `feDisplacementMap`. Mask dùng `mask-image` với gradient tròn. |

Khung ảnh rộng tối đa `480px`, ảnh hiển thị tối đa `240px`. Từ `600px` trở xuống, CSS giảm khoảng đệm và kích thước nút. Tùy chọn hệ thống `prefers-reduced-motion: reduce` tắt hiệu ứng chuyển tiếp trên ảnh.

## Kiểm tra

1. Mở trang và kiểm tra ảnh mặc định là ảnh xám, nút **Gray** được chọn.
2. Bấm lần lượt các nút. Kiểm tra ảnh đổi hiệu ứng và mỗi lúc chỉ có một nút được chọn.
3. Dùng Tab và Enter để chọn hiệu ứng bằng bàn phím.
4. Thu chiều rộng về `360px` để kiểm tra ảnh co lại và các nút tự xuống hàng.

## Ảnh minh họa

![Giao diện phòng thí nghiệm hiệu ứng ảnh Bài 20](./images/demo.png)

## Nguồn tham khảo

Mã giao diện và ảnh minh họa được tham khảo từ bản mẫu Bài 20 trong tệp `ex20.zip`.

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản
