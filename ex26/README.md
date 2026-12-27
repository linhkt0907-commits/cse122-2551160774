# Bài 26 – Form đăng ký Câu lạc bộ Lập trình Web (Bootstrap 6)

## 1. Description
Xây dựng **form đăng ký Câu lạc bộ Lập trình Web** bằng Bootstrap 6 đặt trong thẻ `card` có header xanh lá. Form `#frmClb` dùng lưới `row g-5` gồm: Họ và tên (`hoTen`), Mã sinh viên (`maSv`), Email (`email`, `type="email"`), Lớp (`lop`, `select`), nhóm radio **Kỹ năng yêu thích** (`kn`: HTML5 / CSS3, JavaScript, Bootstrap 6), vùng **Mục tiêu tham gia** (`mucTieu`, `textarea`), checkbox cam kết (`camKet`, `required`) và 2 nút **Nhập lại** (reset) / **Đăng ký ngay** (submit). Khi submit hợp lệ, JavaScript hiển thị hộp thông báo `#ketQua` (alert xanh lá) theo đúng định dạng `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …`; bấm **Nhập lại** thì ẩn và xóa thông báo.

Mục tiêu:
- Thực hành Form Bootstrap 6: `form-label`, `form-control`, `form-field`, `form-group`, radio `.radio`, checkbox `.check`, lưới `md:col-6` / `col-12`.
- Sử dụng validation HTML5 (`required`, `type="email"`, `data-bs-validate`, `checkValidity()`, `reportValidity()`).
- Xử lý sự kiện `submit` và `reset` bằng JavaScript: chặn tải lại trang, đọc giá trị các trường, cập nhật kết quả bằng `textContent`.
- Đảm bảo trợ năng: mỗi điều khiển có `label for`, `name`, `id` duy nhất.

## 2. Technologies Used
- HTML5 (`form`, `input` text/email/radio/checkbox, `select`, `textarea`, `label for`, `required`)
- Bootstrap 6 (`6.0.0-alpha.2` – CSS & JS Bundle qua CDN jsDelivr)
- CSS3 (tinh chỉnh `.club-card`, con trỏ cho nhãn)
- JavaScript (DOM, `addEventListener('submit' / 'reset')`, `preventDefault`, `checkValidity`, `reportValidity`, `classList`, `textContent`, template string)
- Visual Studio Code

## 3. Repository Structure
```
ex26/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex26
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server (cần Internet để tải Bootstrap 6 từ CDN).
2. Điền **Họ và tên**, **Mã sinh viên**, **Email** (bắt buộc, đúng định dạng email), chọn **Lớp**, **Kỹ năng yêu thích**, nhập **Mục tiêu tham gia** và giữ tick **cam kết**.
3. Bấm **Đăng ký ngay**: nếu thiếu/sai trường bắt buộc, trình duyệt báo lỗi ngay tại trường đó; nếu hợp lệ, hộp xanh hiện:
   `Đăng ký thành công: Nguyễn Văn A (2251172001 - 64KTPM1) | Kỹ năng: HTML5 / CSS3`
4. Bấm **Nhập lại**: form về mặc định và hộp thông báo biến mất.

## 6. Code Snippets

### HTML – cấu trúc form Bootstrap 6
```html
<form id="frmClb" class="row g-5" data-bs-validate>
  <div class="md:col-6 form-field">
    <label class="form-label fw-semibold" for="hoTen">Họ và tên</label>
    <input type="text" class="form-control" id="hoTen" name="hoTen" placeholder="Nguyễn Văn A" required />
  </div>

  <div class="md:col-6 form-field">
    <label class="form-label fw-semibold" for="email">Email</label>
    <input type="email" class="form-control" id="email" name="email" placeholder="sv@tlu.edu.vn" required />
  </div>

  <div class="col-12 form-group">
    <span class="form-label fw-semibold">Kỹ năng yêu thích</span>
    <div class="d-flex flex-wrap gap-7">
      <div class="form-field">
        <input class="radio" type="radio" name="kn" id="knHtml" value="HTML5 / CSS3" checked />
        <label for="knHtml">HTML5 / CSS3</label>
      </div>
      <!-- JavaScript, Bootstrap 6 -->
    </div>
  </div>

  <div class="col-12 text-end">
    <button type="reset" class="btn-solid theme-secondary me-3">Nhập lại</button>
    <button type="submit" class="btn-solid theme-success">Đăng ký ngay</button>
  </div>
</form>

<div id="ketQua" class="alert theme-success mt-5 mb-0 d-none" role="alert"></div>
```

### JavaScript – xử lý submit và reset
```js
const form = document.getElementById('frmClb');
const resultBox = document.getElementById('ketQua');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;
  const kyNang = form.querySelector('input[name="kn"]:checked').value;

  resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  resultBox.classList.remove('d-none');
});

form.addEventListener('reset', () => {
  resultBox.classList.add('d-none');
  resultBox.textContent = '';
});
```

### CSS – tinh chỉnh thẻ form
```css
.club-card {
  max-width: 720px;
}

.form-field > label,
.form-group > .form-label {
  cursor: pointer;
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Form đăng ký Câu lạc bộ Lập trình Web](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
