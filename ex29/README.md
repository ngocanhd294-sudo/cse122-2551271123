# Bài 29 — Bảng dữ liệu sinh viên và phân trang

## Giới thiệu

Trang **Bảng kết quả học tập** hiển thị điểm trung bình và trạng thái của
năm sinh viên trong Học kỳ 2 năm 2026. Bảng có hàng tiêu đề nền tối, các
dòng xen kẽ và huy hiệu **Đạt** hoặc **Thi lại**.

Thanh phân trang minh họa thao tác chọn trang theo đề. Khi bấm **Trước**,
**Sau** hoặc số **1**, **2**, **3**, trạng thái trang đang chọn thay đổi.
Bảng giữ nguyên năm dòng dữ liệu mẫu.

## Yêu cầu và cách chạy

Dùng trình duyệt hiện đại, bật JavaScript và có Internet để tải Bootstrap
6.0.0-alpha.2 từ jsDelivr. Mở `ex29/index.html` bằng **Open with Live Server**
trong VS Code hoặc mở trực tiếp bằng trình duyệt.

Trên Windows, có thể chạy lệnh sau từ thư mục gốc của repository.

```powershell
Start-Process .\ex29\index.html
```

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Thẻ kết quả học tập, bảng dữ liệu, huy hiệu và JavaScript cập nhật phân trang |
| `css/style.css` | Giới hạn chiều rộng thẻ, đặt chiều rộng tối thiểu của bảng và viền focus |
| `images/` | Hai ảnh chụp dùng trong README |

## Kiểm tra responsive

| Chiều rộng đã thử trên Chromium | Kết quả |
| --- | --- |
| `320px`, `375px`, `576px` | Bảng cuộn ngang trong vùng `.table-responsive`. Thanh phân trang vẫn vừa màn hình. |
| `768px`, `1024px`, `1280px` | Cả sáu cột hiển thị cùng lúc. |

Có thể vuốt ngang trên điện thoại hoặc đưa focus vào vùng bảng rồi dùng
phím mũi tên để xem các cột nằm bên phải.

## Kiểm tra giao diện

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Mở trang | Bảng có năm dòng, bốn huy hiệu **Đạt** và một huy hiệu **Thi lại** |
| Rê chuột qua một dòng | Dòng đó được làm nổi nhẹ |
| Chọn trang 2 hoặc 3 | Màu trang đang chọn và thuộc tính `aria-current` cập nhật đúng |
| Chọn trang 1 hoặc trang 3 | Nút **Trước** khóa ở trang 1. Nút **Sau** khóa ở trang 3. |
| Dùng Tab, Enter hoặc Space | Có thể chọn số trang và thao tác với các nút đang bật |

## Ảnh demo

**Màn hình máy tính**

![Bảng kết quả học tập hiển thị đủ sáu cột và thanh phân trang trên máy tính](./images/demo-desktop-29.png)

**Màn hình điện thoại**

![Bảng điểm ở đầu vùng cuộn ngang và thanh phân trang trên điện thoại](./images/demo-mobile-29.png)

## Nguồn tham khảo

- [Bootstrap 6 — Tables](https://getbootstrap.com/docs/6.0/content/tables/)
- [Bootstrap 6 — Badges](https://getbootstrap.com/docs/6.0/components/badge/)
- [Bootstrap 6 — Pagination](https://getbootstrap.com/docs/6.0/components/pagination/)

## Sinh viên thực hiện

- **Họ tên** Đỗ Thị Ngọc Ánh
- **Mã sinh viên** 2551271123
- **Học phần** CSE122 – Phát triển ứng dụng Web cơ bản