# Bài 28 – Khám phá điểm đến (Bootstrap 6: Carousel & Tabs)

## 1. Description
Xây dựng trang **Khám phá điểm đến** bằng Bootstrap 6 gồm 2 component tương tác:
- **Carousel** `#trinh` (lớp `carousel-overlay slide`) trình chiếu 3 ảnh: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc. Mỗi ảnh có khối chú thích nền đen mờ đặt giữa phía dưới; thanh điều khiển trong vùng ảnh gồm nút **Trước** (`data-bs-slide="prev"`), 3 chấm chỉ số (`data-bs-slide-to="0/1/2"`) và nút **Tiếp** (`data-bs-slide="next"`).
- **Thanh Tab** `nav nav-pills` gồm 3 tab **Giới thiệu / Lịch trình / Chi phí** (`data-bs-toggle="tab"`, `data-bs-target="#t1|#t2|#t3"`) điều khiển vùng `tab-content` bên dưới.

Mục tiêu:
- Thực hành component Bootstrap 6: `carousel` (`carousel-overlay`, `carousel-inner`, `carousel-item`, `carousel-indicators`, `data-bs-slide`, `data-bs-slide-to`) và `nav-pills` + `tab-content` (`data-bs-toggle="tab"`).
- Kết hợp tiện ích vị trí để đặt chú thích nổi trên ảnh (`position-absolute`, `bottom-0`, `start-50`, `translate-middle-x`, `bg-opacity-50`).
- Đảm bảo trợ năng: nút điều khiển có chữ ẩn `visually-hidden`, chấm chỉ số có `aria-label`, tab đang chọn có `aria-current`.
- Tinh chỉnh chiều rộng khung và chiều cao ảnh bằng CSS (`object-fit: cover`).

## 2. Technologies Used
- HTML5 (`img` có `alt`, `width`, `height`; `button`; `ul/li`; `aria-label`, `visually-hidden`)
- Bootstrap 6 (`6.0.0-alpha.2` – CSS & JS Bundle qua CDN jsDelivr)
- CSS3 (`object-fit: cover`, `max-width`)
- Visual Studio Code

## 3. Repository Structure
```
ex28/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex28
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server (cần Internet để tải Bootstrap 6 từ CDN).
2. Carousel hiển thị ảnh Vịnh Hạ Long kèm chú thích “Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới”; không tự chạy để dễ quan sát.
3. Bấm nút **Tiếp** / **Trước** hoặc 3 chấm chỉ số để chuyển giữa các ảnh Vịnh Hạ Long → Hang Sơn Đoòng → Thác Bản Giốc.
4. Bấm các nút **Giới thiệu**, **Lịch trình**, **Chi phí** để đổi nội dung khung bên dưới.

## 6. Code Snippets

### HTML – Carousel có chú thích nổi và điều khiển
```html
<div class="carousel carousel-overlay slide rounded overflow-hidden shadow" id="trinh">
  <div class="carousel-inner">
    <div class="carousel-item active position-relative">
      <img src="images/1-vinh-ha-long.jpg" class="d-block w-100" alt="Vịnh Hạ Long với những đảo đá vôi giữa mặt nước xanh" width="1200" height="711" />
      <div class="position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3">
        <h5>Vịnh Hạ Long</h5>
        <p class="mb-0">Kỳ quan thiên nhiên thế giới</p>
      </div>
    </div>
    <!-- 2 slide: Hang Sơn Đoòng, Thác Bản Giốc -->
  </div>

  <div class="carousel-overlay-controls">
    <button type="button" class="btn-icon btn-subtle theme-secondary" data-bs-target="#trinh" data-bs-slide="prev">
      <span class="carousel-icon-prev"></span>
      <span class="visually-hidden">Trước</span>
    </button>

    <div class="carousel-indicators">
      <button type="button" class="active" data-bs-target="#trinh" data-bs-slide-to="0" aria-current="true" aria-label="Ảnh 1: Vịnh Hạ Long"></button>
      <button type="button" data-bs-target="#trinh" data-bs-slide-to="1" aria-label="Ảnh 2: Hang Sơn Đoòng"></button>
      <button type="button" data-bs-target="#trinh" data-bs-slide-to="2" aria-label="Ảnh 3: Thác Bản Giốc"></button>
    </div>

    <button type="button" class="btn-icon btn-subtle theme-secondary" data-bs-target="#trinh" data-bs-slide="next">
      <span class="carousel-icon-next"></span>
      <span class="visually-hidden">Tiếp</span>
    </button>
  </div>
</div>
```

### HTML – Tabs giá trị bên dưới
```html
<ul class="nav nav-pills">
  <li class="nav-item"><button type="button" class="nav-link active" data-bs-toggle="tab" data-bs-target="#t1">Giới thiệu</button></li>
  <li class="nav-item"><button type="button" class="nav-link" data-bs-toggle="tab" data-bs-target="#t2">Lịch trình</button></li>
  <li class="nav-item"><button type="button" class="nav-link" data-bs-toggle="tab" data-bs-target="#t3">Chi phí</button></li>
</ul>

<div class="tab-content bg-body border p-7 mt-5 rounded shadow-sm">
  <div class="tab-pane show active" id="t1">Hành trình khám phá các danh thắng nổi tiếng Việt Nam với dịch vụ tiêu chuẩn 4 sao.</div>
  <div class="tab-pane" id="t2">Ngày 1: Hà Nội - Hạ Long. Ngày 2: Quảng Bình - Sơn Đoòng. Ngày 3: Cao Bằng - Bản Giốc.</div>
  <div class="tab-pane" id="t3">Trọn gói 4.900.000đ/người (đã bao gồm vé tham quan, khách sạn và xe đưa đón).</div>
</div>
```

### CSS – kích thước khung trình chiếu
```css
.container {
  max-width: 900px;
}

.carousel-item img {
  height: 360px;
  object-fit: cover;
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Trang Khám phá điểm đến với Carousel và Tabs](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
