# Bài 24 – Bảng giá khoá học (3 gói dịch vụ)

## 1. Description
Xây dựng **Bảng giá khoá học** gồm 3 gói dịch vụ xếp cạnh nhau dạng thẻ: **Starter** (Cơ bản — 0 đ), **Pro** (Phổ biến nhất — 499 k/tháng) và **Team** (Nâng cao — 1.2 tr/tháng). Mỗi thẻ có nhãn tag, tên gói, giá lớn, danh sách quyền lợi có dấu ✓ và nút hành động. Gói **Pro** được làm nổi bật (viền màu chàm, nút màu chàm, nâng lên bằng `transform: translateY(-10px)`); các thẻ luôn cao bằng nhau nhờ `align-items: stretch` và danh sách quyền lợi co giãn `flex: 1`.

Mục tiêu:
- Thực hành CSS Grid 3 cột `repeat(3, 1fr)` kết hợp Flexbox trong từng thẻ để các nút luôn thẳng hàng ở đáy.
- Tạo thẻ nổi bật với viền màu, đổ bóng màu và dịch chuyển `translateY`.
- Tạo danh sách quyền lợi có dấu ✓ bằng pseudo-element `::before` và `list-style: none`.
- Rèn luyện responsive: dưới 768px các gói xếp thành 1 cột, bỏ hiệu ứng nâng thẻ.

## 2. Technologies Used
- HTML5 (`section`, `article`, `ul/li`, `button`, `aria-label`)
- CSS3 (CSS Grid, Flexbox, `transform: translateY`, `box-shadow`, `border-radius`, pseudo-element `::before`, CSS variables `:root`, `@media`)
- Visual Studio Code

## 3. Repository Structure
```
ex24/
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
cd cse122-2551160774/ex24
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Trang hiển thị 3 gói: **Starter** (0 đ), **Pro** (499 k/tháng — gói nổi bật, viền chàm và nút “Đăng ký ngay”), **Team** (1.2 tr/tháng).
3. So sánh danh sách quyền lợi (dấu ✓ màu chàm) của từng gói; 3 nút hành động nằm thẳng hàng ở đáy các thẻ.
4. Thu hẹp cửa sổ dưới 768px: 3 gói xếp dọc.

## 6. Code Snippets

### HTML – thẻ gói Pro nổi bật
```html
<article class="plan hot">
  <span class="tag">Phổ biến nhất</span>
  <h2 class="plan-name">Pro</h2>
  <p class="price"><span class="amount">499</span> <span class="unit">k/tháng</span></p>
  <ul class="features">
    <li>30 bài HTML/CSS/JS</li>
    <li>Bootstrap 6</li>
    <li>Chấm bài + phản hồi</li>
    <li>Hỗ trợ 1-1</li>
  </ul>
  <button class="btn btn-primary" type="button">Đăng ký ngay</button>
</article>
```

### CSS – lưới 3 gói và thẻ nổi bật
```css
.plans {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  align-items: stretch;
}

.plan {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 26px 22px;
  text-align: center;
  background-color: #ffffff;
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
}

.plan.hot {
  border: 2px solid var(--indigo);
  transform: translateY(-10px);
  box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22);
}
```

### CSS – danh sách quyền lợi có dấu ✓ và nút nhấn
```css
.features {
  flex: 1;
  width: 100%;
  margin: 0 0 22px;
  padding: 16px 0 0;
  border-top: 1px solid var(--border);
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.features li::before {
  content: "✓";
  margin-right: 8px;
  color: var(--indigo);
  font-weight: 700;
}

.btn-primary {
  background-color: var(--indigo);
  border-color: var(--indigo);
  color: #ffffff;
}

@media (max-width: 768px) {
  .plans { grid-template-columns: 1fr; }
  .plan.hot { transform: none; }
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Bảng giá khoá học 3 gói dịch vụ](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
