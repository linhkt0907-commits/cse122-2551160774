// Lấy form và thông báo chung
const theDangKy = document.getElementById("the-dk");
const thongBaoChung = document.getElementById("thong-bao");

// Gom từng ô nhập cùng dòng thông báo tương ứng
const cacTruong = {
  hoTen: {
    oNhap: document.getElementById("ho-ten"),
    oThongBao: document.getElementById("tb-ho-ten")
  },
  email: {
    oNhap: document.getElementById("email"),
    oThongBao: document.getElementById("tb-email")
  },
  matKhau: {
    oNhap: document.getElementById("mat-khau"),
    oThongBao: document.getElementById("tb-mat-khau")
  },
  xacNhan: {
    oNhap: document.getElementById("xac-nhan"),
    oThongBao: document.getElementById("tb-xac-nhan")
  }
};

// Mỗi hàm trả về chuỗi lý do lỗi, hoặc null nếu hợp lệ
function kiemTraHoTen(giaTri) {
  const ten = giaTri.trim();
  if (ten === "") return "Vui lòng nhập họ và tên";
  if (ten.length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
  return null;
}

function kiemTraEmail(giaTri) {
  const email = giaTri.trim();
  if (email === "") return "Vui lòng nhập email";
  if (/\s/.test(email)) return "Email không được chứa khoảng trắng";

  const phan = email.split("@");
  if (phan.length !== 2) return "Email không hợp lệ (cần đúng một ký tự @)";

  const [tenNguoiDung, tenMien] = phan;
  if (tenNguoiDung === "") return "Email không hợp lệ (thiếu tên người dùng)";
  if (tenMien === "") return "Email không hợp lệ (thiếu tên miền)";
  if (!tenMien.includes(".") || tenMien.startsWith(".") || tenMien.endsWith(".")) {
    return "Email không hợp lệ (thiếu tên miền)";
  }
  return null;
}

function kiemTraMatKhau(giaTri) {
  if (giaTri === "") return "Vui lòng nhập mật khẩu";
  if (giaTri.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
  return null;
}

function kiemTraXacNhan(giaTri) {
  if (giaTri === "") return "Vui lòng xác nhận mật khẩu";
  if (giaTri !== cacTruong.matKhau.oNhap.value) return "Mật khẩu xác nhận không khớp";
  return null;
}

const hamKiemTra = {
  hoTen: kiemTraHoTen,
  email: kiemTraEmail,
  matKhau: kiemTraMatKhau,
  xacNhan: kiemTraXacNhan
};

// Hiển thị viền đỏ/xanh cho ô nhập và dòng thông báo dưới ô
function hienThiTrangThai(truong, lyDoLoi) {
  const { oNhap, oThongBao } = truong;

  if (lyDoLoi === null) {
    oNhap.classList.remove("loi");
    oNhap.classList.add("ok");
    oThongBao.className = "tb ok";
    oThongBao.textContent = "✓ Hợp lệ";
  } else {
    oNhap.classList.remove("ok");
    oNhap.classList.add("loi");
    oThongBao.className = "tb loi";
    oThongBao.textContent = "✗ " + lyDoLoi;
  }
}

function kiemTraMotTruong(tenTruong) {
  const truong = cacTruong[tenTruong];
  const lyDoLoi = hamKiemTra[tenTruong](truong.oNhap.value);
  hienThiTrangThai(truong, lyDoLoi);
  thongBaoChung.textContent = "";
  return lyDoLoi === null;
}

// Kiểm tra ngay khi người dùng gõ (sự kiện input)
Object.keys(cacTruong).forEach(function (tenTruong) {
  cacTruong[tenTruong].oNhap.addEventListener("input", function () {
    kiemTraMotTruong(tenTruong);

    // Khi mật khẩu thay đổi, kiểm tra lại ô xác nhận nếu ô đó đã có dữ liệu
    if (tenTruong === "matKhau" && cacTruong.xacNhan.oNhap.value !== "") {
      kiemTraMotTruong("xacNhan");
    }
  });
});

// Kiểm tra toàn bộ biểu mẫu khi bấm nút Đăng ký
theDangKy.addEventListener("submit", function (suKien) {
  suKien.preventDefault();

  const thuTuKiemTra = ["hoTen", "email", "matKhau", "xacNhan"];
  let oDauTienLoi = null;

  thuTuKiemTra.forEach(function (tenTruong) {
    const hopLe = kiemTraMotTruong(tenTruong);
    if (!hopLe && oDauTienLoi === null) {
      oDauTienLoi = cacTruong[tenTruong].oNhap;
    }
  });

  if (oDauTienLoi === null) {
    thongBaoChung.textContent = "✓ Đăng ký thành công! Thông tin đã vượt qua kiểm tra.";
  } else {
    thongBaoChung.textContent = "";
    oDauTienLoi.focus();
  }
});
