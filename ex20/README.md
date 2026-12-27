# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh (CSS3 & SVG Filter)

## 1. Description
Xây dựng **Phòng thí nghiệm hiệu ứng ảnh**: một khung trưng bày ảnh hoa hồng (`images/hoahong.gif`) kèm dòng chữ ánh kim *“Special For You”*, bên dưới là thanh 13 nút bấm tương ứng 13 hiệu ứng: **Gray, Xray, Invert, Flip H, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha**. Khi bấm một nút, ảnh chuyển ngay sang hiệu ứng tương ứng (hiệu ứng CSS `filter`, `transform`, `opacity` và bộ lọc SVG `feTurbulence` + `feDisplacementMap` cho hiệu ứng sóng nước **Wave**), nút được chọn sáng màu xanh, dòng trạng thái bên dưới cập nhật tên hiệu ứng hiện tại.

Mục tiêu:
- Thực hành các hàm CSS Filter: `grayscale()`, `invert()`, `drop-shadow()`, `blur()`, `contrast()`, `brightness()` và `transform: scaleX/scaleY/skewX`.
- Biết dùng SVG Filter (`<filter id="song">`) kết hợp `filter: url(#song)` để tạo hiệu ứng uốn sóng ảnh.
- Thay đổi class của ảnh bằng JavaScript theo `data-effect` của nút được bấm, kèm `transition` để chuyển hiệu ứng mượt.
- Tạo chữ ánh kim bằng `background-clip: text` và cập nhật trạng thái bằng `textContent` (an toàn XSS).

## 2. Technologies Used
- HTML5 (`button` có `aria-pressed`, `role="group"`, `aria-live="polite"`, ảnh có `alt`, `width`, `height`, SVG inline)
- CSS3 (`filter`, `transform`, `transition`, `background-clip: text`, `linear-gradient`, CSS variables `:root`, `@media`)
- JavaScript (DOM, `dataset`, `classList`, `addEventListener`, arrow function, template/string nối)
- Visual Studio Code

## 3. Repository Structure
```
ex20/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── hoahong.gif
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex20
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Ảnh hoa hồng mặc định ở hiệu ứng **Gray** (đen trắng); dòng trạng thái ghi “Hiệu ứng hiện tại: Gray”.
3. Bấm lần lượt các nút để xem 13 hiệu ứng:
   - Gray (đen trắng), Xray (âm bản đen trắng), Invert (âm bản màu)
   - Flip H (lật ngang), FlipV (lật dọc)
   - Glow (phát sáng vàng), Shadow (bóng mờ), Bold Shadow (bóng đặc), DropShadow (bóng đổ xa)
   - Blur (làm mờ), Wave (uốn sóng bằng SVG Filter `#song`), Mask (tăng tương phản), Alpha (mờ 40%)
4. Nút đang chọn có nền xanh nổi bật; dòng trạng thái bên dưới đổi theo tên hiệu ứng.

## 6. Code Snippets

### HTML – SVG Filter tạo hiệu ứng sóng
```html
<svg class="svg-defs" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <filter id="song" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.015 0.06" numOctaves="1" seed="3" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
</svg>
```

### JavaScript – đổi hiệu ứng khi bấm nút
```js
const effectImage = document.getElementById('effectImage');
const effectButtons = document.querySelectorAll('.effect-btn');
const effectStatus = document.getElementById('effectStatus');

const applyEffect = (button) => {
  const effect = button.dataset.effect;

  effectButtons.forEach((btn) => {
    btn.classList.remove('is-active');
    btn.setAttribute('aria-pressed', 'false');
  });

  button.classList.add('is-active');
  button.setAttribute('aria-pressed', 'true');

  effectImage.className = 'effect-image fx-' + effect;
  effectStatus.textContent = 'Hiệu ứng hiện tại: ' + button.textContent;
};

effectButtons.forEach((button) => {
  button.addEventListener('click', () => applyEffect(button));
});
```

### CSS – các lớp hiệu ứng cho ảnh
```css
.effect-image {
  display: block;
  width: 100%;
  max-width: 420px;
  height: auto;
  border-radius: 8px;
  transition: filter 0.45s ease, transform 0.45s ease, opacity 0.45s ease;
}

.effect-image.fx-gray { filter: grayscale(1); }
.effect-image.fx-xray { filter: invert(1) grayscale(1); }
.effect-image.fx-invert { filter: invert(1); }
.effect-image.fx-flip-h { transform: scaleX(-1); }
.effect-image.fx-flip-v { transform: scaleY(-1); }
.effect-image.fx-glow { filter: drop-shadow(0 0 14px var(--gold)) drop-shadow(0 0 28px rgba(255, 215, 0, 0.55)); }
.effect-image.fx-bold-shadow { filter: drop-shadow(6px 6px 0 #000000); }
.effect-image.fx-blur { filter: blur(3px); }
.effect-image.fx-wave { filter: url(#song); transform: skewX(6deg); }
.effect-image.fx-alpha { opacity: 0.4; }
```

### CSS – chữ ánh kim “Special For You”
```css
.art-title {
  font-size: 30px;
  font-weight: 800;
  font-style: italic;
  letter-spacing: 1px;
  background: linear-gradient(180deg, #fff8d6 0%, #ffd700 38%, #b8860b 62%, #ffd700 82%, #fffbe6 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 6px rgba(255, 215, 0, 0.35));
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Phòng thí nghiệm hiệu ứng ảnh với 13 hiệu ứng](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
