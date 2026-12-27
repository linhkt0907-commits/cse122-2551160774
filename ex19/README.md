# Bài 19 – Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## 1. Description
Xây dựng trang giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”** theo bố cục 2 cột: ảnh đồi cát Mũi Né bên trái (có bo góc và đổ bóng), tiêu đề và nội dung bên phải. Tiêu đề màu vàng có hiệu ứng `text-shadow`; hai đoạn văn đặt trong khung **viền nét đứt** màu cam; các từ khóa nổi bật (**Phan Thiết**, **Hòn Rơm**) được in đậm màu đỏ.

Mục tiêu:
- Thực hành bố cục lưới 2 cột bằng CSS Grid (`grid-template-columns: 300px 1fr`).
- Tạo hiệu ứng chữ nổi bật bằng `text-shadow` và đổ bóng cho ảnh bằng `box-shadow`.
- Tạo khung nhấn mạnh bằng `border: dashed` và đánh dấu từ khóa bằng thẻ `strong` kết hợp class màu đỏ.
- Rèn luyện responsive: dưới 720px, ảnh và nội dung xếp chồng 1 cột.

## 2. Technologies Used
- HTML5 (`article`, `figure`, `img` có `alt`, `width`, `height`, `strong`)
- CSS3 (CSS Grid, `text-shadow`, `box-shadow`, `border: dashed`, CSS variables `:root`, `@media`)
- Visual Studio Code

## 3. Repository Structure
```
ex19/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── muine.jpg
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex19
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Trang hiển thị ảnh đồi cát Mũi Né bên trái, bên phải là tiêu đề **Mũi Né – Huyền bí và quyến rũ** màu vàng có đổ bóng.
3. Hai đoạn văn nằm trong khung viền nét đứt màu cam; từ khóa **Phan Thiết** và **Hòn Rơm** in đậm màu đỏ.
4. Thu hẹp cửa sổ dưới 720px: ảnh chuyển lên trên, nội dung xuống dưới.

## 6. Code Snippets

### HTML – bố cục ảnh và nội dung
```html
<article class="dest-article">
  <figure class="dest-figure">
    <img src="images/muine.jpg" alt="Đồi cát Mũi Né uốn lượn dưới nắng vàng" width="1280" height="853" />
  </figure>

  <div class="dest-content">
    <h1>Mũi Né – Huyền bí và quyến rũ</h1>
    <div class="dashed-box">
      <p>Biển và cát là những gì mà <strong class="keyword">Phan Thiết</strong> hào hiệp ban tặng cho du khách. …</p>
      <p>… Bờ biển <strong class="keyword">Hòn Rơm</strong> sạch và đẹp, nước trong xanh, sóng chạy dưới chân những hàng dừa mát rượi.</p>
    </div>
  </div>
</article>
```

### CSS – lưới 2 cột và tiêu đề đổ bóng
```css
.dest-article {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 28px;
  align-items: start;
  background-color: var(--surface);
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 10px 30px rgba(201, 162, 39, 0.12);
}

.dest-figure img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
  object-fit: cover;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

.dest-content h1 {
  color: var(--gold);
  font-size: 28px;
  line-height: 1.3;
  text-shadow: 1px 1px 0 #ffffff, 2px 2px 4px rgba(0, 0, 0, 0.25);
  margin-bottom: 16px;
}
```

### CSS – khung nét đứt và từ khóa màu đỏ
```css
.dashed-box {
  border: 2px dashed var(--orange);
  border-radius: 8px;
  padding: 20px;
}

.keyword {
  color: var(--red);
  font-weight: 700;
}

@media (max-width: 720px) {
  .dest-article {
    grid-template-columns: 1fr;
    padding: 20px 16px;
  }
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Trang địa danh Mũi Né – Huyền bí và quyến rũ](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
