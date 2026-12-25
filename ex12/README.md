# Bài 12 – Lịch vạn niên

## 1. Description
Xây dựng trang **Lịch vạn niên** bằng HTML, CSS và JavaScript: tờ lịch hiển thị năm, tháng, ngày và thứ trong tuần bằng tiếng Việt; người dùng nhập ngày, tháng, năm để in lịch; lời chào trên tờ lịch tự thay đổi theo giờ hiện tại.

Mục tiêu:
- Thực hành thao tác DOM: cập nhật nội dung các phần tử theo dữ liệu người dùng nhập.
- Làm việc với đối tượng `Date` và `Intl.DateTimeFormat` để tính, định dạng thứ trong tuần bằng tiếng Việt.
- Xử lý sự kiện `submit` của biểu mẫu, kiểm tra dữ liệu nhập hợp lệ (ngày có thật trong tháng hay không).
- Rèn luyện CSS: bố cục Flexbox cho biểu mẫu, màu sắc, hiệu ứng hover/focus và media query cho màn hình nhỏ.

## 2. Technologies Used
- HTML5 (thẻ `form`, `label`, `input type="number"`, `div`, `p`)
- CSS3 (Flexbox, `box-shadow`, `:focus`, `:hover`, media query)
- JavaScript (`Date`, `Intl.DateTimeFormat`, `Number.isInteger`, sự kiện `submit`)
- Visual Studio Code

## 3. Repository Structure
```
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── Nen.gif
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex12
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Tờ lịch hiển thị sẵn ngày mặc định 24/12/2026, kèm lời chào theo giờ hiện tại của máy:
   - Trước 12 giờ: “Chào buổi sáng!”
   - Từ 12 giờ đến trước 18 giờ: “Chào buổi chiều!”
   - Từ 18 giờ trở đi: “Chào buổi tối!”
3. Nhập **Ngày**, **Tháng**, **Năm** rồi bấm **In lịch** → tờ lịch cập nhật ngày, tháng, năm và thứ tương ứng (ví dụ 24/12/2026 → Thứ Năm, 02/09/2026 → Thứ Tư).
4. Nếu nhập ngày không tồn tại (ví dụ 31/02/2026) hoặc tháng ngoài khoảng 1–12 → trình duyệt hiện cảnh báo “Ngày tháng năm không hợp lệ!” hoặc “Vui lòng nhập ngày, tháng, năm hợp lệ!” và tờ lịch giữ nguyên.
5. Thu nhỏ cửa sổ dưới 550px → biểu mẫu tự xuống dòng, nút **In lịch** trải rộng hết hàng.

## 6. Code Snippets

### JavaScript – hiển thị lịch và thứ bằng tiếng Việt
```js
function hienThiLich(day, month, year) {
    // Tạo đối tượng Date
    const ngayThang = new Date(year, month - 1, day);

    // Định dạng thứ bằng tiếng Việt
    const dinhDangThu = new Intl.DateTimeFormat(
        'vi-VN',
        { weekday: 'long' }
    );

    const tenThu = dinhDangThu.format(ngayThang);

    // Cập nhật thông tin lên tờ lịch
    nam.textContent = year;
    thang.textContent = "Tháng " + month;
    ngay.textContent = day;
    thu.textContent = tenThu.charAt(0).toUpperCase() + tenThu.slice(1);
}
```

### JavaScript – kiểm tra ngày có tồn tại trong tháng hay không
```js
// Kiểm tra ngày có tồn tại trong tháng hay không
const ngayThang = new Date(year, month - 1, day);

if (
    ngayThang.getFullYear() !== year ||
    ngayThang.getMonth() !== month - 1 ||
    ngayThang.getDate() !== day
) {
    alert("Ngày tháng năm không hợp lệ!");
    return;
}
```

### JavaScript – lời chào theo giờ hiện tại
```js
function hienthiLoiChao() {
    const gioHienTai = new Date().getHours();

    if (gioHienTai < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gioHienTai < 18) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}
```

### CSS – tờ lịch và biểu mẫu nhập
```css
.to-lich {
    border: 1px solid #ccc;
    background: #FFFFFF;
    border-radius: 12px;
    padding: 26px 10px;
    text-align: center;
}

.ngay {
    color: #C62828;
    font-size: 52px;
    font-weight: bold;
    margin: 12px 0 2px;
}

#form-lich {
    border: 2px solid #1565C0;
    border-radius: 8px;
    display: flex;
    gap: 10px;
    align-items: center;
    justify-content: center;
    padding: 30px;
}
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Lịch vạn niên](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
