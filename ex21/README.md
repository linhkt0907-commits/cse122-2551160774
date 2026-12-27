# Bài 21 – Bố cục cổng thông tin 4 vùng (CSS Grid Areas)

## 1. Description
Xây dựng trang **Hệ thống bài tập Lập trình Web** theo bố cục cổng thông tin 4 vùng bằng CSS Grid `grid-template-areas`:
- **Banner** phía trên: logo (`images/LogoTT.gif`), nền ảnh `images/Nen_banner.jpg` phủ màu đỏ và tiêu đề trang.
- **Menu dọc bên trái**: nền đỏ chuyển sắc, 4 mục “Ngôn ngữ HTML”, “Ngôn ngữ JavaScript”, “Các đối tượng trong JavaScript”, “CSS và bố cục hiện đại” (liên kết tới nội dung tương ứng).
- **Nội dung chính ở giữa**: tiêu đề “Bài tập HTML cơ bản”, thanh **sub-menu** nền vàng (Đảo chuỗi, Phân tích chuỗi, Tìm và thay thế) và khung nội dung gồm 6 mục bài học.
- **Cột quảng cáo bên phải**: 2 ảnh banner `Qcao01.gif`, `Qcao02.gif`.

Mục tiêu:
- Thực hành CSS Grid với `grid-template-columns: 200px 1fr 160px` và `grid-template-areas` cho bố cục 4 vùng.
- Dùng ảnh nền banner (`background-image`, `background-size: cover`) kết hợp màu nền dự phòng.
- Rèn luyện menu dọc/ngang, trạng thái `:hover`, `.is-active` và neo nội bộ `#id`.
- Responsive: dưới 760px, các vùng xếp chồng thành 1 cột.

## 2. Technologies Used
- HTML5 (`header`, `nav`, `main`, `aside`, `section`, `img` có `alt`, `width`, `height`; `aria-label`)
- CSS3 (CSS Grid `grid-template-areas`, `linear-gradient`, `background-image`, `transition`, CSS variables `:root`, `@media`)
- Visual Studio Code

## 3. Repository Structure
```
ex21/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   └── Qcao02.gif
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex21
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Quan sát bố cục 4 vùng: banner trên cùng, menu đỏ bên trái, nội dung chính ở giữa (sub-menu vàng + khung bài học), cột quảng cáo bên phải.
3. Bấm các mục trong menu dọc hoặc sub-menu để cuộn tới nội dung tương ứng trong khung bài học.
4. Di chuột qua các mục menu để xem hiệu ứng đổi nền/đẩy chữ.
5. Thu hẹp cửa sổ dưới 760px: 4 vùng xếp thành 1 cột, 2 ảnh quảng cáo nằm ngang.

## 6. Code Snippets

### CSS – bố cục 4 vùng bằng Grid Areas
```css
.portal {
  display: grid;
  grid-template-columns: 200px 1fr 160px;
  grid-template-areas:
    "banner banner banner"
    "menu main qc";
  background-color: var(--surface);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14);
}

.banner {
  grid-area: banner;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 22px;
  color: #ffffff;
  background-color: var(--primary);
  background-image: url("../images/Nen_banner.jpg");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.side-menu {
  grid-area: menu;
  background: linear-gradient(180deg, var(--primary), var(--primary-dark));
  padding: 8px 0;
}

.content { grid-area: main; background-color: var(--surface); padding: 20px 24px; }
.ads { grid-area: qc; display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 14px 10px; border-left: 1px solid var(--border); }
```

### CSS – menu dọc và sub-menu vàng
```css
.side-menu a {
  display: block;
  padding: 12px 18px;
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 15px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.22);
  transition: background-color 0.2s ease, padding-left 0.2s ease;
}

.side-menu a:hover,
.side-menu a:focus-visible {
  background-color: rgba(0, 0, 0, 0.18);
  padding-left: 24px;
}

.sub-menu {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  background-color: var(--yellow);
  border-radius: 6px;
  padding: 10px 16px;
  margin-bottom: 16px;
}
```

### CSS – responsive dưới 760px
```css
@media (max-width: 760px) {
  .portal {
    grid-template-columns: 1fr;
    grid-template-areas:
      "banner"
      "menu"
      "main"
      "qc";
  }

  .ads {
    flex-direction: row;
    justify-content: center;
    border-left: none;
    border-top: 1px solid var(--border);
  }
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Cổng thông tin bài tập Lập trình Web bố cục 4 vùng](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
