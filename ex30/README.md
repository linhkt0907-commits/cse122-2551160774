# Bài 30 – Bảng điều khiển quản trị học phần Web (Bootstrap 6 Admin Dashboard)

## 1. Description
Xây dựng **Bảng điều khiển quản trị CSE.TLU Admin** bằng Bootstrap 6 theo bố cục 2 cột: **sidebar** nền tối bên trái (logo chữ “CSE.TLU Admin” + menu dọc Tổng quan / Sinh viên / Bài tập / Báo cáo, mục đang chọn nền xanh `bg-primary`) và **vùng nội dung chính** bên phải gồm:
- Thanh tiêu đề “Bảng điều khiển học phần Web” kèm nút **+ Thêm bài tập**.
- **4 thẻ thống kê** (`md:col-3`): Sinh viên (128), Đã nộp (96), Chưa nộp (32), Điểm TB (7.8) — mỗi thẻ có số lớn màu theo theme và **thanh tiến độ** `.progress` tương ứng 80%, 75%, 25%, 78%.
- Thẻ **Tiến độ theo chương** dạng `list-group`: 4 chương với huy hiệu trạng thái màu (Hoàn thành 100% — xanh lá, Đang học 85% — xanh dương, Đang học 70% — xanh lam nhạt, Mới mở 50% — vàng).

Mục tiêu:
- Thực hành bố cục Dashboard bằng `container-fluid`, `row g-0 min-vh-100`, `col` và sidebar tự đặt chiều rộng.
- Sử dụng component Bootstrap 6: `card`, `progress` / `progress-bar` (kèm `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`), `list-group`, `badge` theo theme.
- Tùy biến biến CSS của Bootstrap (`--bs-progress-height`) để chỉnh độ dày thanh tiến độ.
- Responsive: dưới 768px sidebar chiếm toàn bộ chiều ngang và xếp trên nội dung.

## 2. Technologies Used
- HTML5 (`aside`, `main`, `nav`, `ul/li`, `role="progressbar"`, `aria-*`)
- Bootstrap 6 (`6.0.0-alpha.2` – CSS & JS Bundle qua CDN jsDelivr)
- CSS3 (CSS variables `--bs-progress-height`, `@media`, Flexbox/grid của Bootstrap)
- Visual Studio Code

## 3. Repository Structure
```
ex30/
├── index.html
├── css/
│   └── style.css
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex30
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server (cần Internet để tải Bootstrap 6 từ CDN).
2. Quan sát sidebar tối bên trái (mục **Tổng quan** đang sáng `bg-primary`) và nội dung chính bên phải.
3. Bấm các mục Sinh viên / Bài tập / Báo cáo để cuộn tới khu vực tương ứng; bấm Tổng quan để về đầu.
4. Xem 4 thẻ thống kê với thanh tiến độ màu (80%, 75%, 25%, 78%) và thẻ **Tiến độ theo chương** với huy hiệu trạng thái.
5. Thu hẹp cửa sổ dưới 768px: sidebar trải rộng toàn trang và nằm phía trên nội dung.

## 6. Code Snippets

### HTML – bố cục sidebar + nội dung chính
```html
<div class="container-fluid px-0">
  <div class="row g-0 min-vh-100">
    <aside class="sidebar bg-inverse fg-white p-5">
      <h5 class="fw-bold border-bottom pb-3">CSE.TLU Admin</h5>
      <ul class="nav flex-column gap-1 mt-5">
        <li class="nav-item">
          <a class="nav-link w-100 justify-content-start active bg-primary fg-white rounded" aria-current="page" href="#tong-quan">Tổng quan</a>
        </li>
        <li class="nav-item">
          <a class="nav-link w-100 justify-content-start fg-white fg-opacity-50" href="#sinh-vien">Sinh viên</a>
        </li>
        <!-- Bài tập, Báo cáo -->
      </ul>
    </aside>

    <main class="col p-7" id="tong-quan">
      <!-- thanh tiêu đề, 4 thẻ thống kê, thẻ Tiến độ theo chương -->
    </main>
  </div>
</div>
```

### HTML – thẻ thống kê với thanh tiến độ
```html
<div class="md:col-3">
  <div class="card shadow-sm border-0 h-100">
    <div class="card-body">
      <div class="fg-3 text-sm">Sinh viên</div>
      <h3 class="fw-bold fg-primary mb-0">128</h3>
      <div class="progress" role="progressbar" aria-label="Tỷ lệ sinh viên" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
        <div class="progress-bar theme-primary" style="width: 80%"></div>
      </div>
    </div>
  </div>
</div>
```

### HTML – danh sách tiến độ theo chương
```html
<ul class="list-group list-group-flush">
  <li class="list-group-item d-flex justify-content-between align-items-center">
    Chương 1: HTML5 Cơ bản
    <span class="badge theme-success">Hoàn thành 100%</span>
  </li>
  <li class="list-group-item d-flex justify-content-between align-items-center">
    Chương 2: JavaScript DOM
    <span class="badge theme-primary">Đang học 85%</span>
  </li>
  <!-- Chương 3: theme-info, Chương 4: theme-warning -->
</ul>
```

### CSS – chiều rộng sidebar, độ dày thanh tiến độ và responsive
```css
.sidebar {
  width: 230px;
}

.progress {
  --bs-progress-height: 6px;
}

@media (max-width: 767.98px) {
  .sidebar {
    width: 100%;
  }

  .sidebar + .col {
    flex: 0 0 100%;
    max-width: 100%;
  }
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Bảng điều khiển quản trị học phần Web CSE.TLU Admin](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
