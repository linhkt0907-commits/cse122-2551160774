# Bài 14 – Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## 1. Description
Xây dựng trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên Việt Nam: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động Phong Nha.

Mục tiêu:
- Kết xuất giao diện thẻ từ mảng dữ liệu đối tượng JavaScript kết hợp lưới CSS Grid 3 cột.
- Định dạng dải tiêu đề xanh lá – chữ vàng, đoạn dẫn nhập in nghiêng và đường viền nhận diện chân ảnh.
- Rèn luyện thao tác DOM cơ bản (`createElement`, `append`, `textContent`).

## 2. Technologies Used
- HTML5 (thẻ ngữ nghĩa `header`, `main`, `article`)
- CSS3 (CSS Grid `repeat(3, 1fr)`, biến CSS `--*`, `object-fit: cover`, media query responsive)
- JavaScript (ES6: mảng đối tượng, `forEach`, `append`)
- Visual Studio Code

## 3. Repository Structure
```
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── README.md
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex14
```

## 5. Usage
1. Mở file `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.
2. Quan sát 6 thẻ kỳ quan được JavaScript kết xuất vào lưới 3 cột × 2 hàng.
3. Thu nhỏ cửa sổ trình duyệt để kiểm tra lưới chuyển còn 2 cột rồi 1 cột.

## 6. Code Snippets

### JavaScript – kết xuất thẻ từ mảng dữ liệu
```js
const danhSachKyQuan = [
  {
    ten: "Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    anh: "images/1-vinh-ha-long.jpg"
  }
  // ... 5 kỳ quan còn lại
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

danhSachKyQuan.forEach(function (kyQuan, viTri) {
  const the = document.createElement("article");
  the.className = "the";
  // thêm ảnh, tiêu đề đánh số 1..6 và đoạn mô tả
  luoiKyQuan.appendChild(the);
});
```

### CSS – lưới 3 cột và thẻ kỳ quan
```css
.luoi-ky-quan {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  padding: 20px 24px;
}

.the img {
  display: block;
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-bottom: 3px solid var(--xanh-la);
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Trang 6 kỳ quan thiên nhiên Việt Nam](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
