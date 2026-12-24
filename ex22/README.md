# Bài 22 — Chuyển đổi giao diện Sáng / Tối

## Giới thiệu

Trang minh họa cách chuyển chủ đề bằng CSS Variables và JavaScript.
Giao diện mở ở chế độ Sáng. Nút gạt chuyển giữa hai chế độ và dòng cuối
trang cho biết chế độ đang dùng.

## Yêu cầu và cách chạy

Dùng trình duyệt hiện đại có bật JavaScript. Bài chạy trực tiếp từ tệp
HTML. Mở `ex22/index.html` bằng trình duyệt hoặc chọn **Open with Live Server**
trong VS Code.

Từ thư mục gốc của repository trên Windows, có thể chạy:

```powershell
Start-Process .\ex22\index.html
```

## Cấu trúc thư mục

| Tệp | Nội dung |
|---|---|
| `index.html` | Tiêu đề, nút gạt, ba thẻ nội dung và dòng trạng thái |
| `css/style.css` | Hai bảng màu, bố cục responsive và chuyển động |
| `js/script.js` | Bật hoặc tắt chế độ Tối, cập nhật trạng thái nút |

Nguồn bố cục và bảng màu là đề thực hành Bài 22 của học phần CSE122.
Nút gạt và giao diện được vẽ bằng CSS.
## Ảnh demo

![Giao diện Bài 22 ở chế độ tối sau khi bật nút gạt](./images/bai22.png)
## Kiểm tra

| Thao tác | Kết quả mong đợi |
|---|---|
| Mở trang | Nền sáng, chấm trắng ở trái, dòng cuối báo chế độ Sáng |
| Bấm nút gạt | Nền tối, chấm trắng sang phải, dòng cuối báo chế độ Tối |
| Bấm lại | Trang trở về chế độ Sáng |
| Dùng Tab rồi Enter hoặc Space | Viền focus hiện rõ và nút đổi chế độ |
| Thu vùng hiển thị về `360px` | Tiêu đề, nút gạt và ba thẻ vẫn vừa màn hình |
| Bật tùy chọn giảm chuyển động của hệ thống | Các màu vẫn đổi và chấm trắng đổi vị trí ngay |

Lựa chọn chế độ có hiệu lực trong phiên mở trang. Tải lại trang sẽ bắt đầu
ở chế độ Sáng.

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản