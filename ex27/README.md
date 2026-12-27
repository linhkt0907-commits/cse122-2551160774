# Bài 27 – Danh lam thắng cảnh (Bootstrap 6: Card, Dialog & Accordion)

## 1. Description
Xây dựng trang **Danh lam thắng cảnh** bằng Bootstrap 6 gồm 3 phần chính:
- **Lưới thẻ Card** (`row g-7`, cột `sm:col-6 lg:col-4`): 3 thẻ giới thiệu Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha. Mỗi thẻ có nút **Chi tiết** mang `data-bs-toggle="dialog"`, `data-bs-target="#md"` kèm `data-title` / `data-info` riêng.
- **Hộp thoại Dialog** `#md` (`<dialog class="dialog">`) với tiêu đề `#mdTitle`, nội dung `#mdBody`, nút ✕ và nút **Đóng** đều có `data-bs-dismiss="dialog"`. Khi mở, sự kiện `show.bs.dialog` cập nhật tiêu đề và lịch trình / giá vé theo nút vừa bấm (qua `event.relatedTarget`).
- **Accordion** `#ac` dùng các thẻ `<details name="ac">` (chỉ mở một mục tại một thời điểm): “Kinh nghiệm du lịch” (mở sẵn) và “Chi phí dự kiến”.

Mục tiêu:
- Thực hành component Bootstrap 6: `card`, `dialog` (`data-bs-toggle="dialog"`, `data-bs-dismiss="dialog"`), `accordion` dựa trên `<details>/<summary>`.
- Lắng nghe sự kiện `show.bs.dialog` để đổ dữ liệu động từ nút kích hoạt vào hộp thoại bằng `textContent`.
- Sử dụng lưới responsive `sm:col-6 lg:col-4` và `h-100` để các thẻ cao bằng nhau, nút luôn nằm đáy thẻ (`mt-auto w-100`).
- Tinh chỉnh ảnh thẻ bằng `object-fit: cover`.

## 2. Technologies Used
- HTML5 (`dialog`, `details`, `summary`, `button`, `img` có `alt`, `width`, `height`, SVG inline)
- Bootstrap 6 (`6.0.0-alpha.2` – CSS & JS Bundle qua CDN jsDelivr)
- CSS3 (`object-fit: cover`)
- JavaScript (module, `addEventListener('show.bs.dialog')`, `event.relatedTarget`, `dataset`, `textContent`)
- Visual Studio Code

## 3. Repository Structure
```
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex27
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server (cần Internet để tải Bootstrap 6 từ CDN).
2. Trang hiển thị 3 thẻ địa danh (3 cột trên màn hình lớn, 2 cột ≥ 576px, 1 cột trên điện thoại).
3. Bấm **Chi tiết** trên một thẻ: hộp thoại hiện tên địa danh và thông tin “Lịch trình … | Giá vé …” tương ứng.
4. Đóng hộp thoại bằng nút ✕, nút **Đóng** hoặc phím Esc.
5. Bấm vào tiêu đề **Kinh nghiệm du lịch** / **Chi phí dự kiến** để mở – thu gọn nội dung accordion (mở mục này sẽ tự đóng mục kia).

## 6. Code Snippets

### HTML – nút mở Dialog kèm dữ liệu riêng
```html
<button type="button" class="btn-solid theme-danger mt-auto w-100"
        data-bs-toggle="dialog" data-bs-target="#md"
        data-title="Hang Sơn Đoòng"
        data-info="Lịch trình: tour 4 ngày 3 đêm xuyên rừng Phong Nha – Kẻ Bàng. | Giá vé: 72.000.000đ/người.">
  Chi tiết
</button>
```

### HTML – Dialog và Accordion dạng details
```html
<dialog class="dialog" id="md" aria-labelledby="mdTitle">
  <div class="dialog-header">
    <h5 class="dialog-title" id="mdTitle">Thông tin địa danh</h5>
    <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Đóng hộp thoại"></button>
  </div>
  <div class="dialog-body" id="mdBody">Chọn nút Chi tiết trên một thẻ địa danh để xem lịch trình và giá vé.</div>
  <div class="dialog-footer">
    <button type="button" class="btn-solid theme-secondary" data-bs-dismiss="dialog">Đóng</button>
  </div>
</dialog>

<div class="accordion theme-primary mt-7 shadow-sm" id="ac">
  <details class="accordion-item" name="ac" open>
    <summary class="accordion-header">Kinh nghiệm du lịch <svg class="accordion-icon" …>…</svg></summary>
    <div class="accordion-body">Nên đặt vé trước 2 tuần và chuẩn bị trang phục phù hợp theo mùa.</div>
  </details>
  <details class="accordion-item" name="ac">
    <summary class="accordion-header">Chi phí dự kiến <svg class="accordion-icon" …>…</svg></summary>
    <div class="accordion-body">Chi phí trung bình từ 2.500.000đ đến 5.500.000đ/người.</div>
  </details>
</div>
```

### JavaScript – đổ dữ liệu vào Dialog khi mở
```js
const dialog = document.getElementById('md');
const dialogTitle = document.getElementById('mdTitle');
const dialogBody = document.getElementById('mdBody');

dialog.addEventListener('show.bs.dialog', (event) => {
  const trigger = event.relatedTarget;
  if (!trigger) return;

  dialogTitle.textContent = trigger.dataset.title;
  dialogBody.textContent = trigger.dataset.info;
});
```

### CSS – ảnh thẻ
```css
.card-img-top {
  height: 175px;
  object-fit: cover;
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Danh lam thắng cảnh với Card, Dialog và Accordion](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
