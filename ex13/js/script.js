const IMG_DIR = "images/";

function layTenAnhSo(n) {
  const chuc = Math.floor(n / 10);
  const donVi = n % 10;
  return [`${IMG_DIR}0${chuc}.gif`, `${IMG_DIR}0${donVi}.gif`];
}

function layLoiChao(gio) {
  if (gio >= 5 && gio < 11) return "Chào buổi sáng";
  if (gio >= 11 && gio < 13) return "Chào buổi trưa";
  if (gio >= 13 && gio < 18) return "Chào buổi chiều";
  return "Chào buổi tối";
}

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

  // Nhấp nháy dấu hai chấm mỗi giây (kết hợp nếu haicham.gif là ảnh tĩnh)
  const c1 = document.getElementById("c1");
  const c2 = document.getElementById("c2");
  c1.classList.toggle("hidden", giay % 2 === 1);
  c2.classList.toggle("hidden", giay % 2 === 1);

  document.getElementById("loiChao").textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);