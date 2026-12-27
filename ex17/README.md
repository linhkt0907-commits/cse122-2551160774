# Bài 17 – Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## 1. Description
Xây dựng biểu mẫu “Đăng ký tài khoản” với 4 trường dữ liệu và kiểm tra dữ liệu đầu vào phía trình duyệt (Client-side Validation).

Quy tắc kiểm tra:
- **Họ và tên:** không được bỏ trống, tối thiểu 2 ký tự.
- **Email:** phải đúng định dạng địa chỉ thư điện tử (có `@` và tên miền phía sau, ví dụ `an.nv@tlu.edu.vn`).
- **Mật khẩu:** ít nhất 6 ký tự.
- **Xác nhận mật khẩu:** không rỗng và khớp chính xác với ô Mật khẩu.

Phản hồi trực quan:
- Ô không hợp lệ: viền đỏ `#dc2626`, nền hồng nhạt `#fef2f2`, dòng thông báo chữ đỏ `✗ [Lý do lỗi]`.
- Ô hợp lệ: viền xanh lá `#16a34a`, dòng thông báo xanh lá `✓ Hợp lệ`.
- Kiểm tra ngay khi bấm nút Đăng ký và cả khi người dùng gõ (`input` event).

## 2. Technologies Used
- HTML5 (`form` có `novalidate`, `label`, các loại `input`, `role="alert"`)
- CSS3 (biến CSS `--*`, trạng thái `input.loi` / `input.ok`, `.tb.loi` / `.tb.ok`, `:focus-visible`, media query)
- JavaScript (hàm kiểm tra, `addEventListener`, `classList`, `preventDefault`)
- Visual Studio Code

## 3. Repository Structure
```
ex17/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── README.md
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex17
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Gõ thử từng ô để thấy phản hồi ngay lập tức:
   - Họ tên: `Nguyễn Văn An` → ✓ Hợp lệ; để trống hoặc 1 ký tự → ✗ kèm lý do.
   - Email: `an.nv@` → ✗ Email không hợp lệ (thiếu tên miền); `an.nv@tlu.edu.vn` → ✓ Hợp lệ.
   - Mật khẩu: dưới 6 ký tự → ✗ Mật khẩu phải có ít nhất 6 ký tự.
   - Xác nhận mật khẩu: gõ khác mật khẩu → ✗ Mật khẩu xác nhận không khớp.
3. Bấm **Đăng ký**: nếu còn ô lỗi, con trỏ tự chuyển tới ô lỗi đầu tiên; nếu tất cả hợp lệ sẽ hiện thông báo thành công.

## 6. Code Snippets

### JavaScript – kiểm tra Email theo từng lý do lỗi
```js
function kiemTraEmail(giaTri) {
  const email = giaTri.trim();
  if (email === "") return "Vui lòng nhập email";
  if (/\s/.test(email)) return "Email không được chứa khoảng trắng";

  const phan = email.split("@");
  if (phan.length !== 2) return "Email không hợp lệ (cần đúng một ký tự @)";

  const [tenNguoiDung, tenMien] = phan;
  if (tenNguoiDung === "") return "Email không hợp lệ (thiếu tên người dùng)";
  if (tenMien === "") return "Email không hợp lệ (thiếu tên miền)";
  if (!tenMien.includes(".") || tenMien.startsWith(".") || tenMien.endsWith(".")) {
    return "Email không hợp lệ (thiếu tên miền)";
  }
  return null;
}
```

### JavaScript – hiển thị trạng thái đỏ/xanh
```js
function hienThiTrangThai(truong, lyDoLoi) {
  const { oNhap, oThongBao } = truong;

  if (lyDoLoi === null) {
    oNhap.classList.remove("loi");
    oNhap.classList.add("ok");
    oThongBao.className = "tb ok";
    oThongBao.textContent = "✓ Hợp lệ";
  } else {
    oNhap.classList.remove("ok");
    oNhap.classList.add("loi");
    oThongBao.className = "tb loi";
    oThongBao.textContent = "✗ " + lyDoLoi;
  }
}
```

### CSS – màu viền và nền theo trạng thái
```css
.truong input.loi {
  border: 2px solid var(--do-loi);
  background-color: var(--hong-nen);
}

.truong input.ok {
  border: 2px solid var(--xanh-ok);
  background-color: #ffffff;
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Biểu mẫu đăng ký tài khoản](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
