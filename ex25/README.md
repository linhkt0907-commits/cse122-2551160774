# Bài 25 – CSE.TLU Travel (Bootstrap 6: Navbar Drawer, Hero Banner, Grid 12 cột)

## 1. Description
Xây dựng trang du lịch **CSE.TLU Travel – Khám phá Việt Nam** bằng **Bootstrap 6** (CDN `bootstrap@6.0.0-alpha.2`). Trang gồm:
- **Navbar** nền xanh `bg-primary`, thương hiệu “CSE.TLU Travel” và nút hamburger mở **Drawer** (menu trượt từ cạnh phải trên màn hình nhỏ, còn trên màn hình lớn `lg:navbar-expand` hiển thị menu ngang inline).
- **Hero banner** dạng khối trắng bo góc lớn (`rounded-5`, `shadow-sm`) với tiêu đề “Khám phá Việt Nam”.
- **Lưới 12 cột** (`row g-7` + 3 cột `md:col-4`): 3 thẻ `card h-100` giới thiệu Vịnh Hạ Long, Thác Bản Giốc, Đỉnh Fansipan, mỗi thẻ có ảnh `card-img-top`, tiêu đề, mô tả và nút “Xem thêm”.
- **Footer** nền đen `bg-black fg-white` ở cuối trang (đích của liên kết “Liên hệ”).

Mục tiêu:
- Làm quen với Bootstrap 6: hệ thống tiện ích mới (`bg-1`, `fg-3`, `p-7`, `g-7`, `md:col-4`, `lg:navbar-expand`, `fs-3xl`).
- Sử dụng **Navbar + Drawer** responsive (`data-bs-toggle="drawer"`, `data-bs-target`, `data-bs-dismiss="drawer"`).
- Thực hành Grid 12 cột và Card (`card`, `card-body`, `card-img-top`, `h-100`) kết hợp Flexbox tiện ích (`mt-auto`, `align-self-start`).
- Tinh chỉnh CSS riêng cho ảnh thẻ và thương hiệu, giữ responsive dưới 768px.

## 2. Technologies Used
- HTML5 (thẻ ngữ nghĩa `nav`, `main`, `section`, `footer`, `dialog`; `aria-label`, `aria-controls`, `aria-current`)
- Bootstrap 6 (`6.0.0-alpha.2` – CSS & JS Bundle qua CDN jsDelivr)
- CSS3 (`object-fit: cover`, `@media`, `letter-spacing`)
- Visual Studio Code

## 3. Repository Structure
```
ex25/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex25
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server (cần Internet để tải Bootstrap 6 từ CDN).
2. Trên màn hình lớn (≥ 992px): menu “Trang chủ / Điểm đến / Liên hệ” hiển thị ngang trên navbar.
3. Trên màn hình nhỏ: bấm nút hamburger để mở **Drawer** menu trượt từ phải; bấm nút ✕ hoặc vùng ngoài để đóng.
4. Cuộn xuống xem Hero banner và lưới 3 thẻ địa danh (Vịnh Hạ Long, Thác Bản Giốc, Đỉnh Fansipan).
5. Nút “Xem thêm” cuộn tới footer “Liên hệ”.

## 6. Code Snippets

### HTML – Navbar với Drawer responsive
```html
<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#trang-chu">CSE.TLU Travel</a>
    <button type="button" class="btn-icon navbar-toggler" data-bs-toggle="drawer" data-bs-target="#menu" aria-label="Mở menu điều hướng" aria-controls="menu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <dialog class="drawer drawer-end" id="menu" aria-label="Menu điều hướng">
      <div class="drawer-header">
        <h5 class="drawer-title">Menu</h5>
        <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Đóng menu"></button>
      </div>
      <div class="drawer-body">
        <ul class="nav navbar-nav ms-auto">
          <li class="nav-item"><a class="nav-link active" aria-current="page" href="#trang-chu">Trang chủ</a></li>
          <li class="nav-item"><a class="nav-link" href="#diem-den">Điểm đến</a></li>
          <li class="nav-item"><a class="nav-link" href="#lien-he">Liên hệ</a></li>
        </ul>
      </div>
    </dialog>
  </div>
</nav>
```

### HTML – lưới 12 cột và thẻ địa danh
```html
<div class="row g-7" id="diem-den">
  <div class="md:col-4">
    <div class="card h-100 shadow-sm">
      <img src="images/1-vinh-ha-long.jpg" class="card-img-top" alt="Vịnh Hạ Long với những đảo đá vôi" width="1200" height="711" />
      <div class="card-body">
        <h5 class="card-title">Vịnh Hạ Long</h5>
        <p class="card-text fg-3">Kỳ quan thiên nhiên thế giới với hàng nghìn đảo đá vôi.</p>
        <a href="#lien-he" class="btn-outline theme-primary btn-sm align-self-start mt-auto">Xem thêm</a>
      </div>
    </div>
  </div>
  <!-- 2 thẻ còn lại: Thác Bản Giốc, Đỉnh Fansipan -->
</div>
```

### CSS – tinh chỉnh ảnh thẻ
```css
.card-img-top {
  height: 180px;
  object-fit: cover;
}

.navbar-brand {
  letter-spacing: 0.3px;
}

@media (max-width: 767.98px) {
  .card-img-top {
    height: 200px;
  }
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Trang CSE.TLU Travel dựng bằng Bootstrap 6](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
