# Bài 15 – Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## 1. Description
Xây dựng trang mô phỏng máy tính bỏ túi hoạt động thực tế: nhập biểu thức bằng chuột hoặc bàn phím, tính giá trị biểu thức toán học an toàn.

Mục tiêu:
- Bàn phím lưới 4 cột × 5 hàng bằng `grid-template-columns: repeat(4, 1fr)`, nút số 0 chiếm 2 cột (`grid-column: span 2`).
- Lắng nghe sự kiện bấm phím bàn phím (số, toán tử, Enter, Backspace, Escape).
- Tính giá trị biểu thức có độ ưu tiên toán học, dấu ngoặc, số thập phân mà không dùng `eval`.

## 2. Technologies Used
- HTML5 (thẻ ngữ nghĩa `main`, `button` có `aria-label`)
- CSS3 (CSS Grid, biến CSS `--*`, hiệu ứng hover/active, media query)
- JavaScript (mảng, `addEventListener`, bộ phân tích biểu thức đệ quy)
- Visual Studio Code

## 3. Repository Structure
```
ex15/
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
cd cse122-2551160774/ex15
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Bấm các nút trên bàn phím hoặc gõ trực tiếp: `0-9`, `.`, `+ - * / %`, `( )`, `Enter` (bằng `=`), `Backspace` (xoá ký tự cuối), `Esc` (xoá hết).
3. Ví dụ: bấm `1 2 + 8 × 3 =` → dòng trên hiển thị `12+8×3`, dòng dưới hiển thị kết quả `36`.

## 6. Code Snippets

### HTML – màn hình 2 dòng và bàn phím lưới
```html
<div class="man-hinh">
  <div class="phep-tinh" id="phep-tinh"></div>
  <div class="ket-qua" id="ket-qua">0</div>
</div>

<div class="bang-nut" id="bang-nut">
  <button type="button" class="nut-xoa" data-gia-tri="C">C</button>
  <!-- ... các nút phép tính, số ... -->
  <button type="button" class="nut-so nut-khong" data-gia-tri="0">0</button>
  <button type="button" class="nut-so" data-gia-tri=".">.</button>
  <button type="button" class="nut-bang" data-gia-tri="=">=</button>
</div>
```

### CSS – lưới bàn phím 4 cột
```css
.bang-nut {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.nut-khong {
  grid-column: span 2;
}
```

### JavaScript – tính biểu thức an toàn theo độ ưu tiên
```js
// Nhân, chia, chia lấy dư (độ ưu tiên cao hơn cộng trừ)
function docNhanChia() {
  let trai = docNhan();
  if (trai === null) return null;
  while (i < s.length && (s[i] === "×" || s[i] === "÷" || s[i] === "%")) {
    const phep = s[i];
    i++;
    const phai = docNhan();
    if (phai === null) return null;
    if (phep === "×") trai *= phai;
    else if (phep === "÷") {
      if (phai === 0) return null;
      trai /= phai;
    } else trai %= phai;
  }
  return trai;
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Máy tính bỏ túi](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
