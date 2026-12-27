# Bài 16 – Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## 1. Description
Xây dựng ứng dụng Danh sách việc cần làm: thêm việc mới, đánh dấu hoàn thành, xoá công việc và tự động đếm số việc chưa hoàn thành.

Mục tiêu:
- Quản lý mảng trạng thái công việc trong JavaScript.
- Thao tác DOM: thêm mới, xoá phần tử, bật/tắt trạng thái hoàn thành (`done`).
- Tự động cập nhật dòng thống kê “Còn X việc chưa hoàn thành”.

## 2. Technologies Used
- HTML5 (thẻ ngữ nghĩa `article`, `header`, `form`, `ul`/`li`, `button`)
- CSS3 (Flexbox, biến CSS `--*`, `:hover`, `:focus-visible`, media query)
- JavaScript (mảng, `filter`, `splice`, event delegation, `dataset`)
- Visual Studio Code

## 3. Repository Structure
```
ex16/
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
cd cse122-2551160774/ex16
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Nhập tên việc vào ô nhập rồi bấm **Thêm** hoặc nhấn **Enter** → công việc xuất hiện, ô nhập được xoá trắng.
3. Bấm vào dòng công việc (hoặc ô vuông bên trái) → chuyển trạng thái hoàn thành: ô vuông tô tím, chữ gạch ngang màu xám.
4. Bấm nút **Xoá** → công việc bị xoá khỏi danh sách.
5. Dòng chân danh sách luôn cập nhật “Còn X việc chưa hoàn thành” sau mỗi thao tác.

## 6. Code Snippets

### JavaScript – thêm việc mới bằng form (hỗ trợ cả Enter)
```js
// Thêm công việc mới từ ô nhập
function themCongViec() {
  const tenViec = oNhap.value.trim();
  if (tenViec === "") {
    oNhap.focus();
    return;
  }
  danhSachViec.push({ ten: tenViec, hoanThanh: false });
  oNhap.value = "";
  oNhap.focus();
  veDanhSach();
}

// Gửi biểu mẫu (bấm nút Thêm)
thanhNhap.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  themCongViec();
});

// Nhấn Enter trong ô nhập để thêm việc mới
oNhap.addEventListener("keydown", function (suKien) {
  if (suKien.key !== "Enter") return;
  suKien.preventDefault();
  themCongViec();
});
```

### JavaScript – đếm việc chưa hoàn thành
```js
function capNhatChanTrang() {
  const conLai = danhSachViec.filter(function (viec) {
    return !viec.hoanThanh;
  }).length;
  chanTrangEl.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}
```

### CSS – trạng thái hoàn thành
```css
li.done .o-kiem {
  background-color: var(--tim-dam);
  border-color: var(--tim-dam);
}

li.done .ten-viec {
  text-decoration: line-through;
  color: var(--chu-xam);
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Danh sách việc cần làm](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
