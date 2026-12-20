# Bài 15 — Ứng dụng máy tính bỏ túi

## Giới thiệu

Máy tính có hai dòng hiển thị gồm biểu thức và kết quả. Ứng dụng hỗ trợ
số thập phân, số âm, dấu ngoặc và các phép cộng, trừ, nhân, chia, chia lấy dư.

## Cách chạy

Mở `ex15/index.html` bằng trình duyệt hoặc chọn **Open with Live Server**
trong VS Code. Trên Windows, có thể dùng PowerShell từ thư mục gốc của repository.

```powershell
Start-Process .\ex15\index.html
```

## Cách sử dụng

- Bấm các nút trên màn hình hoặc gõ biểu thức bằng bàn phím.
- Bấm `=` hoặc Enter để tính. Khi đang chọn một nút bằng Tab, Enter kích hoạt nút đó.
- Bấm `C` hoặc Esc để xóa biểu thức và đưa kết quả về 0.
- Dùng Backspace để xóa ký tự cuối trong biểu thức đang nhập.
- Ký hiệu `%` dùng để chia lấy dư, ví dụ `7 % 4 = 3`.

## Cấu trúc thư mục

| Tệp | Nội dung |
|---|---|
| `index.html` | Màn hình, nút xóa và bàn phím |
| `css/style.css` | Màu sắc, CSS Grid và responsive |
| `js/script.js` | Nhận thao tác, phân tích biểu thức và hiển thị kết quả |
| `images/bai15.png` | Ảnh chụp giao diện sau khi chạy |

## Kỹ thuật sử dụng

- Bàn phím chính có bốn cột và năm hàng, với nút `0` chiếm hai cột.
- Nút `C` đặt ngay trên lưới để giữ đủ nút trong bố cục 4 × 5.
- JavaScript xử lý dấu ngoặc và thực hiện nhân, chia, chia lấy dư trước cộng, trừ.
- Trình phân tích chỉ nhận các ký hiệu phép toán của ứng dụng.
- CSS giữ khung máy rộng tối đa `320px` và giảm khoảng đệm trên màn hình nhỏ.

## Các ca kiểm tra

| Thao tác | Kết quả mong đợi |
|---|---|
| `12 + 8 × 3` | `36` |
| `(12 + 8) × 3` | `60` |
| `8 ÷ 4 × 2` | `4` |
| `7 % 4` | `3` |
| `0.1 + 0.2` | `0.3` |
| `-2 × 3` | `-6` |
| `5 ÷ 0` | Báo “Không thể chia cho 0” |
| `(2 + 3` | Báo “Thiếu dấu ngoặc đóng” |
| Bấm `C` | Xóa biểu thức và đưa kết quả về `0` |

## Ảnh chụp giao diện

![Giao diện máy tính bỏ túi Bài 15](./images/bai15.png)

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản