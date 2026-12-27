// Lấy các phần tử giao diện
const thanhNhap = document.getElementById("thanh-nhap");
const oNhap = document.getElementById("o-nhap");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

// Mảng trạng thái công việc: mỗi phần tử gồm { ten, hoanThanh }
const danhSachViec = [];

// Cập nhật dòng thống kê "Còn X việc chưa hoàn thành"
function capNhatChanTrang() {
  const conLai = danhSachViec.filter(function (viec) {
    return !viec.hoanThanh;
  }).length;
  chanTrangEl.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

// Tạo một dòng <li> cho công việc
function taoDongCongViec(viec, viTri) {
  const li = document.createElement("li");
  li.dataset.viTri = viTri;
  if (viec.hoanThanh) {
    li.classList.add("done");
  }

  const oKiem = document.createElement("span");
  oKiem.className = "o-kiem";
  oKiem.setAttribute("role", "checkbox");
  oKiem.setAttribute("tabindex", "0");
  oKiem.setAttribute("aria-checked", String(viec.hoanThanh));
  oKiem.setAttribute("aria-label", `Đánh dấu hoàn thành: ${viec.ten}`);

  const tenViec = document.createElement("span");
  tenViec.className = "ten-viec";
  tenViec.textContent = viec.ten;

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xoá";

  li.append(oKiem, tenViec, nutXoa);
  return li;
}

// Vẽ lại toàn bộ danh sách từ mảng trạng thái
function veDanhSach() {
  danhSachEl.innerHTML = "";
  danhSachViec.forEach(function (viec, viTri) {
    danhSachEl.appendChild(taoDongCongViec(viec, viTri));
  });
  capNhatChanTrang();
}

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

// Bấm vào dòng công việc để bật/tắt hoàn thành, hoặc bấm nút Xoá để xoá
danhSachEl.addEventListener("click", function (suKien) {
  const dong = suKien.target.closest("li");
  if (!dong) return;

  const viTri = Number(dong.dataset.viTri);
  if (suKien.target.closest(".nut-xoa")) {
    danhSachViec.splice(viTri, 1);
  } else {
    danhSachViec[viTri].hoanThanh = !danhSachViec[viTri].hoanThanh;
  }
  veDanhSach();
});

// Hỗ trợ bàn phím: Enter / Space trên ô vuông để đánh dấu hoàn thành
danhSachEl.addEventListener("keydown", function (suKien) {
  if (suKien.key !== "Enter" && suKien.key !== " ") return;
  if (!suKien.target.classList.contains("o-kiem")) return;

  suKien.preventDefault();
  const dong = suKien.target.closest("li");
  if (!dong) return;

  const viTri = Number(dong.dataset.viTri);
  danhSachViec[viTri].hoanThanh = !danhSachViec[viTri].hoanThanh;
  veDanhSach();

  const oKiemMoi = danhSachEl.querySelector(`li[data-vi-tri="${viTri}"] .o-kiem`);
  if (oKiemMoi) oKiemMoi.focus();
});

capNhatChanTrang();
