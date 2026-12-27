# Bài 13 – Đồng hồ điện tử thời gian thực

## 1. Description
Xây dựng **Đồng hồ điện tử** hiển thị giờ : phút : giây theo thời gian thực. Sáu chữ số của đồng hồ được ghép từ bộ ảnh GIF kiểu số 7 đoạn (`00.gif` – `09.gif`), dấu hai chấm (`haicham.gif`) nhấp nháy mỗi giây; bên dưới là khung lời chào tự đổi theo khung giờ trong ngày.

Mục tiêu:
- Thực hành cập nhật DOM theo thời gian thực bằng `setInterval` và đối tượng `Date`.
- Tách một số thành chữ số hàng chục và hàng đơn vị để chọn đúng ảnh số (`images/0X.gif`).
- Tạo hiệu ứng nhấp nháy dấu hai chấm bằng cách bật/tắt class CSS.
- Rèn luyện bố cục Flexbox, bo góc, đổ bóng cho khung đồng hồ và chữ lời chào responsive bằng `clamp()`.

## 2. Technologies Used
- HTML5 (`img` có `alt`, nhãn `aria-label` cho khung đồng hồ)
- CSS3 (Flexbox, `border-radius`, `box-shadow`, `clamp()`, class `.hidden` với `visibility`)
- JavaScript (`Date`, `setInterval`, `Math.floor`, `%`, `classList.toggle`, template string)
- Visual Studio Code

## 3. Repository Structure
```
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif … 09.gif
│   └── haicham.gif
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex13
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Đồng hồ hiển thị giờ : phút : giây hiện tại (định dạng 24 giờ) và tự cập nhật mỗi giây.
3. Dấu hai chấm giữa giờ – phút – giây nhấp nháy theo nhịp: hiện ở giây chẵn, ẩn ở giây lẻ.
4. Khung lời chào bên dưới tự đổi theo khung giờ:
   - 05:00 – 10:59: “Chào buổi sáng”
   - 11:00 – 12:59: “Chào buổi trưa”
   - 13:00 – 17:59: “Chào buổi chiều”
   - 18:00 – 04:59: “Chào buổi tối”

## 6. Code Snippets

### JavaScript – tách số thành ảnh chữ số hàng chục và hàng đơn vị
```js
const IMG_DIR = "images/";

function layTenAnhSo(n) {
  const chuc = Math.floor(n / 10);
  const donVi = n % 10;
  return [`${IMG_DIR}0${chuc}.gif`, `${IMG_DIR}0${donVi}.gif`];
}
```

### JavaScript – cập nhật đồng hồ và nhấp nháy dấu hai chấm mỗi giây
```js
function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  const [hChuc, hDonVi] = layTenAnhSo(gio);
  const [mChuc, mDonVi] = layTenAnhSo(phut);
  const [sChuc, sDonVi] = layTenAnhSo(giay);

  document.getElementById("h1").src = hChuc;
  document.getElementById("h2").src = hDonVi;
  document.getElementById("m1").src = mChuc;
  document.getElementById("m2").src = mDonVi;
  document.getElementById("s1").src = sChuc;
  document.getElementById("s2").src = sDonVi;

  // Nhấp nháy dấu hai chấm mỗi giây
  const c1 = document.getElementById("c1");
  const c2 = document.getElementById("c2");
  c1.classList.toggle("hidden", giay % 2 === 1);
  c2.classList.toggle("hidden", giay % 2 === 1);

  document.getElementById("loiChao").textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
```

### JavaScript – lời chào theo khung giờ
```js
function layLoiChao(gio) {
  if (gio >= 5 && gio < 11) return "Chào buổi sáng";
  if (gio >= 11 && gio < 13) return "Chào buổi trưa";
  if (gio >= 13 && gio < 18) return "Chào buổi chiều";
  return "Chào buổi tối";
}
```

### CSS – khung đồng hồ và hiệu ứng ẩn dấu hai chấm
```css
.clock-frame {
  background-color: #000000;
  border-radius: 28px;
  padding: 28px 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.18);
}

.clock-frame img {
  height: 92px;
  width: auto;
  display: block;
}

.colon.hidden {
  visibility: hidden;
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Đồng hồ điện tử thời gian thực](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
