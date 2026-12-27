# Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## 1. Description
Xây dựng **Thư viện ảnh danh thắng Việt Nam** gồm 6 khung ảnh (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Đỉnh Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) xếp lưới 3 cột. Mỗi khung ảnh có **lớp phủ chú thích** (gradient đen mờ dần) ở cạnh dưới; khi rê chuột vào, ảnh **phóng to mượt mà** (`scale` kết hợp `transition`). Bố cục tự co về 2 cột rồi 1 cột trên màn hình nhỏ.

Mục tiêu:
- Thực hành CSS Grid dạng lưới ảnh (`repeat(3, 1fr)`) và `object-fit: cover` để ảnh không bị méo.
- Tạo hiệu ứng hover zoom bằng `transform: scale()` + `transition` kết hợp `overflow: hidden` trên khung ảnh.
- Đặt chú thích chồng lên ảnh bằng `position: absolute` và lớp gradient trong suốt.
- Rèn luyện responsive với 2 mốc `@media (max-width: 900px)` và `(max-width: 560px)`.

## 2. Technologies Used
- HTML5 (`figure`, `figcaption`, `img` có `alt`, `width`, `height`, `section` có `aria-label`)
- CSS3 (CSS Grid, `transform: scale`, `transition`, `object-fit: cover`, `position: absolute`, `linear-gradient`, `@media`)
- Visual Studio Code

## 3. Repository Structure
```
ex23/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex23
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Thư viện hiển thị 6 ảnh danh thắng xếp lưới 3 cột, mỗi ảnh có chú thích chữ trắng trên nền gradient tối ở cạnh dưới.
3. Rê chuột vào một khung ảnh: ảnh phóng to dần trong 0,4 giây, phần tràn ra ngoài bị cắt gọn theo khung bo góc.
4. Thu hẹp cửa sổ: dưới 900px còn 2 cột, dưới 560px còn 1 cột.

## 6. Code Snippets

### HTML – một khung ảnh trong lưới
```html
<figure class="photo-item">
  <img src="images/1-vinh-ha-long.jpg" alt="Vịnh Hạ Long với những đảo đá vôi giữa mặt nước xanh" width="1200" height="711" />
  <figcaption class="overlay-caption">Vịnh Hạ Long</figcaption>
</figure>
```

### CSS – lưới ảnh và hiệu ứng hover zoom
```css
.photo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.photo-item {
  position: relative;
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.14);
}

.photo-item img {
  display: block;
  width: 100%;
  height: 180px;
  object-fit: cover;
  transform: scale(1.02);
  transition: transform 0.4s ease;
}

.photo-item:hover img {
  transform: scale(1.12);
}
```

### CSS – lớp phủ chú thích và responsive
```css
.overlay-caption {
  position: absolute;
  inset: auto 0 0 0;
  padding: 10px 14px;
  color: #ffffff;
  font-size: 15px;
  font-weight: 600;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
  pointer-events: none;
}

@media (max-width: 900px) {
  .photo-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 560px) {
  .photo-grid { grid-template-columns: 1fr; }
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Thư viện ảnh danh thắng với hiệu ứng Hover Zoom](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
