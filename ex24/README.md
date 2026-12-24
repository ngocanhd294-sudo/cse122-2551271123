# Bài 24 — Bảng giá dịch vụ 3 gói

## Giới thiệu

Trang bảng giá khóa học gồm các gói Starter, Pro và Team. Gói Pro nằm
ở giữa, có nhãn Phổ biến nhất, viền màu chàm và nút Đăng ký ngay.

## Cách chạy

Dùng trình duyệt hiện đại. Mở trực tiếp `ex24/index.html` hoặc chọn
**Open with Live Server** trong VS Code.

Trên Windows, có thể chạy lệnh sau từ thư mục gốc của repository.

```powershell
Start-Process .\ex24\index.html
```

## Cấu trúc thư mục

| Tệp | Nội dung |
|---|---|
| `index.html` | Tiêu đề, nội dung ba gói và các nút minh họa |
| `css/style.css` | Grid, Flexbox, màu sắc và responsive |

## Kiểm tra giao diện

| Thao tác | Kết quả mong đợi |
|---|---|
| Mở trang ở màn hình rộng | Ba gói nằm cùng hàng, thẻ Pro cao hơn 10px |
| Quan sát hàng nút | Ba nút thẳng hàng ở đáy |
| Thu chiều rộng vùng hiển thị về 768px | Ba thẻ chuyển thành một cột và Pro bỏ độ nâng |
| Dùng phím Tab | Nút đang được chọn có viền focus |
| Bật chế độ tối của hệ thống | Nền và màu chữ đổi theo chế độ tối |
## Ảnh demo

![Bảng giá ba gói Starter, Pro và Team với gói Pro nổi bật ở giữa](./images/bai24.png)
## Phạm vi

Bài thực hành minh họa bố cục bảng giá bằng HTML và CSS. Các nút là mẫu
giao diện cho thao tác bắt đầu, đăng ký và liên hệ. Nội dung gói Pro dùng
Bootstrap 6 theo bản đề cập nhật. Trang được định dạng bằng CSS thuần.

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản