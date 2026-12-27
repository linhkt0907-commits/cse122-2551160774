# Bài 22 – Chế độ Tối / Sáng với CSS Variables

## 1. Description
Xây dựng trang minh họa **chuyển đổi giao diện Sáng / Tối** bằng biến CSS (CSS Custom Properties). Trang gồm thanh tiêu đề có nút gạt (toggle switch), 3 thẻ nội dung giải thích nguyên lý: biến CSS khai báo ở `:root`, JavaScript bật/tắt lớp `dark` trên `<body>`, và hiệu ứng `transition` chuyển màu mượt. Khi bấm nút gạt, toàn bộ trang đổi sang bảng màu tối, nút gạt trượt sang phải và dòng trạng thái cập nhật “Chế độ hiện tại: Tối / Sáng”.

Mục tiêu:
- Thực hành biến CSS `:root` và ghi đè biến theo lớp `body.dark` để đổi giao diện chỉ bằng một class.
- Thực hành JavaScript: `classList.toggle('dark')`, `setAttribute('aria-checked', …)`, `textContent` với template string.
- Tạo nút gạt bằng CSS thuần (pseudo-element `::after`, `transform: translateX`) và hiệu ứng chuyển màu `transition`.
- Đảm bảo trợ năng: `role="switch"`, `aria-checked`, `aria-live="polite"`.

## 2. Technologies Used
- HTML5 (`button` với `role="switch"`, `aria-checked`, `code`, `aria-live`)
- CSS3 (CSS Variables, `transition`, pseudo-element `::after`, `transform`, CSS Grid, `@media`)
- JavaScript (DOM, `classList.toggle`, `addEventListener`, `setAttribute`, template string)
- Visual Studio Code

## 3. Repository Structure
```
ex22/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── README.md
├── Screenshot.png
└── .gitignore
```

## 4. Installation
```bash
git clone https://github.com/linhkt0907-commits/cse122-2551160774.git
cd cse122-2551160774/ex22
```

## 5. Usage
1. Mở `index.html` bằng trình duyệt hoặc Live Server.
2. Trang mặc định ở chế độ **Sáng**: nền trắng, chữ sẫm, nút gạt màu xám với nút tròn bên trái.
3. Bấm nút gạt ở góc phải thanh tiêu đề: trang chuyển sang chế độ **Tối** (nền xanh đen, chữ sáng), nút gạt đổi xanh và trượt sang phải.
4. Dòng trạng thái bên dưới đổi giữa “Chế độ hiện tại: Sáng” và “Chế độ hiện tại: Tối”.
5. Bấm lại nút gạt để quay về chế độ Sáng.

## 6. Code Snippets

### CSS – bảng màu Sáng / Tối bằng biến CSS
```css
:root {
  --bg: #ffffff;
  --text: #0f172a;
  --card: #f1f5f9;
  --border: #e2e8f0;
  --accent: #2563eb;
}

body.dark {
  --bg: #0f172a;
  --text: #e2e8f0;
  --card: #1e293b;
  --border: #334155;
  --accent: #60a5fa;
}

body {
  min-height: 100vh;
  background-color: var(--bg);
  color: var(--text);
  transition: background-color 0.3s ease, color 0.3s ease;
}
```

### CSS – nút gạt chuyển động bằng pseudo-element
```css
.toggle-switch {
  position: relative;
  width: 64px;
  height: 32px;
  border: none;
  border-radius: 999px;
  background-color: #94a3b8;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.toggle-switch::after {
  content: "";
  position: absolute;
  top: 4px;
  left: 4px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  transition: transform 0.3s ease;
}

body.dark .toggle-switch { background-color: var(--accent); }
body.dark .toggle-switch::after { transform: translateX(32px); }
```

### JavaScript – bật/tắt chế độ Tối
```js
const themeToggle = document.getElementById('themeToggle');
const themeStatus = document.getElementById('themeStatus');

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');

  themeToggle.setAttribute('aria-checked', String(isDark));
  themeStatus.textContent = `Chế độ hiện tại: ${isDark ? 'Tối' : 'Sáng'}`;
});
```

## 7. Screenshots

Ảnh chụp giao diện bài tập:

![Chế độ Tối / Sáng với CSS Variables](Screenshot.png)

## 8. Author
- Họ và tên: Nguyễn Phạm Khánh Linh
- Mã sinh viên: 2551160774
- Trường: Đại học Thủy Lợi
- Ngành: Hệ thống Thông tin
