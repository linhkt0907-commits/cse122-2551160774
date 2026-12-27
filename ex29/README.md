# Bài 29 – Bảng kết quả học tập (Bootstrap 6: Table, Badge & Pagination)

## 1. Description
Xây dựng trang **Bảng kết quả học tập** học kỳ 2 - 2026 bằng Bootstrap 6: một thẻ `card` chứa tiêu đề, huy hiệu học kỳ (`badge theme-primary`) và bảng dữ liệu 5 sinh viên (Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái). Đầu bảng nền tối (`thead data-bs-theme="dark"`), các hàng kẻ sọc và đổi màu khi rê chuột (`table-striped table-hover align-middle`), cột điểm và trạng thái căn phải. Cột **Trạng thái** dùng huy hiệu màu: màu xanh **Đạt**, màu vàng **Thi lại**. Bên dưới là thanh **phân trang** (Trước — 1 — 2 — 3 — Sau); JavaScript chuyển trạng thái `.active` và `aria-current="page"` sang trang được bấm.

Mục tiêu:
- Thực hành component Bootstrap 6: `table table-striped table-hover align-middle`, `table-responsive`, `badge` theo theme (`theme-success`, `theme-warning`), `pagination` / `page-item` / `page-link`.
- Đặt thuộc tính `data-bs-theme="dark"` cho `thead` để đổi tông đầu bảng.
- Thực hành JavaScript: bắt sự kiện `click`, `preventDefault()`, `closest('.page-item')`, `classList` và `aria-current` để đổi trang đang chọn.
- Đảm bảo trợ năng: `th scope="col"`, `nav aria-label`, trang bị vô hiệu hóa có `aria-disabled="true"` và `tabindex="-1"`.

## 2. Technologies Used
- HTML5 (bảng `table`, `thead`, `tbody`, `th scope`, `td`, `nav`, `aria-*`)
- Bootstrap 6 (`6.0.0-alpha.2` – CSS & JS Bundle qua CDN jsDelivr)
- CSS3 (`white-space: nowrap`, `min-width`, `text-align`)
- JavaScript (module, `querySelectorAll`, `addEventListener`, `preventDefault`, `closest`, `classList`, `setAttribute/removeAttribute`)
- Visual Studio Code

## 3. Repository Structure
```
ex29/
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
cd cse122-2551160774/ex29
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server (cần Internet để tải Bootstrap 6 từ CDN).
2. Xem bảng 5 sinh viên: cột **Trạng thái** hiện huy hiệu xanh “Đạt” hoặc vàng “Thi lại”, rê chuột để thấy hiệu ứng đổi màu hàng.
3. Bấm số trang **2**, **3** (hoặc **1**): ô đang chọn đổi sang trang vừa bấm; nút **Trước** ở trang đầu bị vô hiệu hóa.
4. Trên màn hình nhỏ, bảng có thanh cuộn ngang (`table-responsive`) mà không phá bố cục trang.

## 6. Code Snippets

### HTML – bảng dữ liệu với huy hiệu trạng thái
```html
<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <thead data-bs-theme="dark">
      <tr>
        <th scope="col">#</th>
        <th scope="col">Mã SV</th>
        <th scope="col">Họ và tên</th>
        <th scope="col">Lớp</th>
        <th scope="col" class="text-end">Điểm TB</th>
        <th scope="col" class="text-end">Trạng thái</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>2251172001</td>
        <td>Nguyễn Văn An</td>
        <td>64KTPM1</td>
        <td class="text-end">8.6</td>
        <td class="text-end"><span class="badge theme-success">Đạt</span></td>
      </tr>
      <!-- các sinh viên còn lại, dòng 4 dùng badge theme-warning "Thi lại" -->
    </tbody>
  </table>
</div>
```

### HTML – thanh phân trang
```html
<nav aria-label="Phân trang bảng kết quả học tập" class="mt-7">
  <ul class="pagination justify-content-center mb-0">
    <li class="page-item disabled">
      <a class="page-link" href="#bang-ket-qua" tabindex="-1" aria-disabled="true">Trước</a>
    </li>
    <li class="page-item active">
      <a class="page-link" href="#bang-ket-qua" data-page="1" aria-current="page">1</a>
    </li>
    <li class="page-item"><a class="page-link" href="#bang-ket-qua" data-page="2">2</a></li>
    <li class="page-item"><a class="page-link" href="#bang-ket-qua" data-page="3">3</a></li>
    <li class="page-item"><a class="page-link" href="#bang-ket-qua">Sau</a></li>
  </ul>
</nav>
```

### JavaScript – đổi trang đang chọn
```js
const pageLinks = document.querySelectorAll('.pagination .page-link[data-page]');

pageLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();

    document.querySelectorAll('.pagination .page-item').forEach((item) => {
      item.classList.remove('active');
      const anchor = item.querySelector('.page-link');
      if (anchor) anchor.removeAttribute('aria-current');
    });

    link.closest('.page-item').classList.add('active');
    link.setAttribute('aria-current', 'page');
  });
});
```

### CSS – tinh chỉnh bảng và phân trang
```css
.table th {
  white-space: nowrap;
}

.pagination .page-link {
  min-width: 2.25rem;
  text-align: center;
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Bảng kết quả học tập với huy hiệu trạng thái và phân trang](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
