const themeToggle = document.getElementById('themeToggle');
const themeStatus = document.getElementById('themeStatus');

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');

  themeToggle.setAttribute('aria-checked', String(isDark));
  themeStatus.textContent = `Chế độ hiện tại: ${isDark ? 'Tối' : 'Sáng'}`;
});
