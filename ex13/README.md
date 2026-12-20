# Bài 13 — Đồng hồ số điện tử thời gian thực

## Giới thiệu

Ứng dụng hiển thị giờ địa phương của thiết bị theo định dạng 24 giờ `hh:mm:ss`.
Sáu chữ số dùng các ảnh GIF từ `00.gif` đến `09.gif`. Hai dấu phân cách dùng
ảnh `haicham.gif`. Bên dưới đồng hồ là lời chào theo buổi.

## Cách chạy

Mở `ex13/index.html` bằng trình duyệt hoặc chọn **Open with Live Server**
trong VS Code. Trên Windows, có thể chạy lệnh sau từ thư mục gốc của repository.

```powershell
Start-Process .\ex13\index.html
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Khung đồng hồ, các ảnh chữ số và lời chào |
| `css/style.css` | Màu sắc, bố cục CSS Grid và responsive |
| `js/script.js` | Lấy giờ hệ thống, tách chữ số và cập nhật mỗi giây |
| `images/00.gif` đến `images/09.gif` | Bộ ảnh chữ số từ 0 đến 9 |
| `images/haicham.gif` | Ảnh dấu hai chấm |
| `images/bai13.png` | Ảnh chụp giao diện sau khi chạy |

## Kỹ thuật sử dụng

- `new Date()` lấy thời gian hiện tại từ thiết bị.
- `Math.floor(n / 10)` và `n % 10` tách hàng chục và hàng đơn vị.
- Sáu ảnh chữ số được cập nhật qua thuộc tính `src`.
- `setInterval(capNhat, 1000)` gọi hàm cập nhật mỗi giây.
- Trước 12 giờ hiển thị lời chào buổi sáng, từ 12 giờ đến trước 18 giờ
  hiển thị lời chào buổi chiều, từ 18 giờ trở đi hiển thị lời chào buổi tối.
- CSS Grid giữ đồng hồ trên một hàng. Media query giảm kích thước ở màn hình hẹp.

## Kiểm tra chức năng

| Thao tác | Kết quả mong đợi |
|---|---|
| Mở trang | Đồng hồ hiện ngay và khớp với giờ hệ thống |
| Quan sát trong vài giây | Phần giây tự cập nhật |
| Quan sát khi giây chuyển từ `59` sang `00` | Phần phút tăng theo giờ hệ thống |
| Quan sát một giá trị nhỏ hơn 10 | Có số 0 đứng đầu, ví dụ `07` |
| Quan sát hai dấu phân cách | Ảnh `haicham.gif` xuất hiện ở đúng hai vị trí |
| Thu vùng hiển thị xuống `360px` | Sáu số và hai dấu vẫn nằm gọn trên một hàng |

## Ảnh chụp giao diện

![Giao diện đồng hồ số điện tử của Bài 13](./images/bai13.png)

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản
- **Liên hệ** [GitHub cá nhân](https://github.com/ngocanhd294-sudo)