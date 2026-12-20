# Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu

Bài thực hành mô phỏng một tờ lịch bloc có bốn dòng thông tin gồm năm, tháng, số ngày và thứ trong tuần. Khi mở trang, ứng dụng hiển thị ngày hiện tại. Người dùng có thể nhập một ngày khác và bấm **In lịch** để tra cứu thứ trong tuần ngay trên trang.

Dòng lời chào lấy theo giờ địa phương trên thiết bị. Trước 12 giờ hiển thị lời chào buổi sáng, từ 12 giờ đến trước 18 giờ hiển thị lời chào buổi chiều, từ 18 giờ trở đi hiển thị lời chào buổi tối.

## Cài đặt và chạy

Bài chạy trực tiếp trên trình duyệt. Trong VS Code, mở `ex12/index.html`, bấm chuột phải và chọn **Open with Live Server** nếu đã cài tiện ích này.

Trên Windows, cũng có thể mở trang bằng PowerShell từ thư mục gốc của repository.

```powershell
Start-Process .\ex12\index.html
```

## Cách sử dụng

1. Nhập ngày, tháng và năm vào ba ô tương ứng.
2. Bấm **In lịch** hoặc nhấn **Enter** trong ô nhập.
3. Xem tờ lịch cập nhật năm, tháng, số ngày và thứ trong tuần.
4. Nếu ngày không tồn tại, đọc thông báo dưới biểu mẫu và sửa lại giá trị đã nhập.

## Cấu trúc thư mục

| Đường dẫn trong `ex12` | Nội dung                                      |
| ---------------------- | --------------------------------------------- |
| `index.html`           | Nội dung trang, tờ lịch và biểu mẫu           |
| `css/style.css`        | Màu sắc, bố cục Flexbox và responsive         |
| `js/script.js`         | Xử lý biểu mẫu, tính thứ và hiển thị lời chào |
| `images/Nen.gif`       | Ảnh nền lặp từ bộ tài nguyên đề bài           |
| `images/bai12.png`      | Ảnh chụp giao diện sau khi chạy               |
| `README.md`            | Tài liệu hướng dẫn chạy và kiểm tra           |

## Thông số giao diện

| Thành phần   | Thiết lập                                                                     |
| ------------ | ----------------------------------------------------------------------------- |
| Khung chính  | Rộng tối đa `420px`, nền trắng bán trong suốt, bo góc `10px` và có đổ bóng    |
| Tờ lịch      | Nền `#FFFFFF`, viền `1px solid #CCCCCC`, bốn dòng căn giữa                    |
| Năm và ngày  | Màu `#C62828`. Năm cỡ `14px`, số ngày in đậm cỡ `52px`                        |
| Tháng và thứ | Màu `#1565C0`, cỡ `18px`                                                      |
| Lời chào     | Màu `#C62828`, cỡ `17px`, in nghiêng và căn giữa                              |
| Biểu mẫu     | Viền `2px solid #1565C0`, bo góc `8px`, Flexbox có khoảng cách `10px`         |
| Màn hình hẹp | Từ `420px` trở xuống, giảm khoảng đệm và cho nút **In lịch** xuống hàng riêng |

## Kỹ thuật sử dụng

- HTML5 dùng `<main>` để đánh dấu nội dung chính, `<form>` cho vùng tra cứu và `<label>` để liên kết nhãn với từng ô nhập.
- CSS khai báo bảng màu trong `:root`, dùng Flexbox cho biểu mẫu và media query cho màn hình hẹp.
- JavaScript tạo ngày bằng `new Date(year, month - 1, day)`. Tháng được trừ `1` vì JavaScript đánh số tháng từ `0` đến `11`.
- `Intl.DateTimeFormat` với `vi-VN` định dạng tên thứ bằng tiếng Việt.
- `event.preventDefault()` giữ trang hiện tại khi gửi biểu mẫu.
- Chương trình đối chiếu ngày, tháng, năm sau khi tạo `Date` để phát hiện các ngày không tồn tại như ngày 31 tháng 4.

## Kiểm tra chức năng

| Thao tác                               | Kết quả mong đợi                                      |
| -------------------------------------- | ----------------------------------------------------- |
| Mở trang                               | Tờ lịch và biểu mẫu hiển thị ngày hiện tại            |
| Nhập `24/12/2026`                      | Hiển thị **Thứ Năm**                                  |
| Nhập `29/02/2024`                      | Hiển thị ngày 29 tháng 2, **Thứ Năm**                 |
| Nhập `29/02/2025`                      | Báo ngày không tồn tại và giữ tờ lịch trước đó        |
| Nhập `31/04/2026`                      | Báo ngày không tồn tại và giữ tờ lịch trước đó        |
| Bấm **In lịch** hoặc nhấn Enter        | Cập nhật tờ lịch tại chỗ                              |
| Thu vùng hiển thị xuống khoảng `360px` | Khung co theo màn hình và nút chuyển xuống hàng riêng |
| Dùng phím Tab                          | Ô nhập và nút đang được chọn có viền xanh             |

## Ảnh chụp giao diện

![Giao diện ứng dụng In lịch tờ của Bài 12](./images/bai12.png)

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản
- **Liên hệ** [GitHub cá nhân](https://github.com/ngocanhd294-sudo)
