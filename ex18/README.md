# Bài 18 – Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## 1. Description
Xây dựng trang bài viết **“Bông điên điển – Món ngon mùa nước nổi”** với tiêu đề màu cam, phụ đề nhỏ bên dưới. Nội dung bài viết gồm 2 đoạn văn kèm ảnh minh họa đặt bên phải (bố cục lưới 2 cột `2fr 1fr`); chữ cái đầu tiên của bài được phóng to và tô màu (`::first-letter`). Bên dưới là khung **“Hương vị miền Nam”** có viền xanh, nền xanh nhạt, tiêu đề in nghiêng và danh sách 7 món đặc sản chia thành **2 cột** bằng CSS `columns`.

Mục tiêu:
- Thực hành bố cục trang bài viết bằng CSS Grid (`grid-template-columns: 2fr 1fr`) kết hợp thẻ ngữ nghĩa `article`, `aside`, `figure`.
- Tạo chữ cái đầu phóng to bằng pseudo-element `::first-letter` (float + font-size lớn + màu nhấn).
- Chia danh sách thành nhiều cột bằng thuộc tính CSS `columns` và `column-gap`.
- Thực hành khung thông tin nổi bật (viền, nền, bo góc) và responsive bằng `@media`.

## 2. Technologies Used
- HTML5 (`article`, `aside`, `figure`, `img` có `alt`, `width`, `height`; `aria-labelledby`)
- CSS3 (CSS Grid, `::first-letter`, multi-column `columns`, CSS variables `:root`, `@media`, `border-radius`, `box-shadow`)
- Visual Studio Code

## 3. Repository Structure
```
ex18/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── Diendien.jpg
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex18
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Trang hiển thị tiêu đề **Bông điên điển** (màu cam) kèm phụ đề *Món ngon mùa nước nổi*.
3. Phần nội dung gồm 2 đoạn văn (chữ đầu tiên phóng to màu cam) và ảnh minh họa đặt bên phải.
4. Bên dưới là khung xanh **Hương vị miền Nam** liệt kê 7 đặc sản miền Nam chia 2 cột.
5. Thu hẹp cửa sổ dưới 720px: lưới bài viết và danh sách tự chuyển về 1 cột.

## 6. Code Snippets

### HTML – bố cục bài viết và khung ẩm thực
```html
<div class="article-grid">
  <div class="article-columns">
    <p>Mỗi năm, vào đầu mùa nước nổi, những cây điên điển bên bờ sông, bờ rạch lại xanh tươi trở lại, trổ đầy hoa vàng rực giữa vùng lũ Đồng bằng sông Cửu Long.</p>
    <p>Trước đây, người dân nghèo dùng bông điên điển nấu cháo cầm cự qua tháng ngày khó khăn. Ngày nay, bông điên điển trở thành món ngon: làm dưa chỉ cần ngâm với giá sống trong nước muối vừa mặn, ba ngày sau là có dĩa dưa chua giòn chấm nước tương ớt.</p>
  </div>

  <figure class="article-figure">
    <img src="images/Diendien.jpg" alt="Những chùm bông điên điển vàng rực bên bờ sông mùa nước nổi" width="1200" height="800" />
  </figure>
</div>

<aside class="taste-box" aria-labelledby="taste-title">
  <h2 id="taste-title">Hương vị miền Nam</h2>
  <ul class="taste-list">
    <li>Bánh tráng Mỹ Lồng, bánh phồng Sơn Đốc</li>
    <li>Dồi lươn rim nước cốt dừa</li>
    <!-- … 5 món còn lại … -->
  </ul>
</aside>
```

### CSS – lưới 2 cột và chữ cái đầu phóng to
```css
.article-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  align-items: start;
}

.article-grid p:first-of-type::first-letter {
  color: var(--primary);
  font-size: 3rem;
  font-weight: 700;
  float: left;
  line-height: 0.85;
  padding-right: 8px;
  padding-top: 4px;
}
```

### CSS – khung “Hương vị miền Nam” và danh sách 2 cột
```css
.taste-box {
  border: 2px solid var(--green);
  background-color: var(--green-light);
  border-radius: var(--radius);
  padding: 16px 20px;
  margin-top: 20px;
}

.taste-box h2 {
  color: var(--green);
  font-style: italic;
  font-size: 20px;
  margin-bottom: 8px;
}

.taste-list {
  columns: 2;
  column-gap: 32px;
  padding-left: 20px;
  color: #1f3d24;
}

@media (max-width: 720px) {
  .article-grid { grid-template-columns: 1fr; }
  .taste-list { columns: 1; }
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Bài viết Bông điên điển và danh sách ẩm thực 2 cột](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
