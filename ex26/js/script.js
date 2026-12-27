const form = document.getElementById('frmClb');
const resultBox = document.getElementById('ketQua');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;
  const kyNang = form.querySelector('input[name="kn"]:checked').value;

  resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  resultBox.classList.remove('d-none');
});

form.addEventListener('reset', () => {
  resultBox.classList.add('d-none');
  resultBox.textContent = '';
});
