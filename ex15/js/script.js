// Lấy các phần tử giao diện
const manHinhPhepTinh = document.getElementById("phep-tinh");
const manHinhKetQua = document.getElementById("ket-qua");
const bangNut = document.getElementById("bang-nut");

const CAC_PHEP_TOAN = ["+", "−", "×", "÷", "%"];

// Trạng thái máy tính: biểu thức đang nhập và cờ báo vừa bấm "="
let bieuThuc = "";
let vuaTinh = false;

function capNhatPhepTinh() {
  manHinhPhepTinh.textContent = bieuThuc;
}

// Làm tròn sai số dấu phẩy động: 0.1 + 0.2 -> 0.3
function dinhDangKetQua(giaTri) {
  return String(Number(giaTri.toFixed(10)));
}

// Bộ phân tích biểu thức an toàn (không dùng eval / Function)
function tinhBieuThuc(chuoi) {
  const s = chuoi.replace(/\s+/g, "");
  let i = 0;

  function laChuSo(kyTu) {
    return kyTu >= "0" && kyTu <= "9";
  }

  function docSo() {
    const batDau = i;
    let daGapCham = false;
    while (i < s.length && (laChuSo(s[i]) || (s[i] === "." && !daGapCham))) {
      if (s[i] === ".") daGapCham = true;
      i++;
    }
    if (i === batDau) return null;
    const giaTri = Number(s.slice(batDau, i));
    return Number.isFinite(giaTri) ? giaTri : null;
  }

  // Phần tử: số, dấu âm/dương đơn và biểu thức trong ngoặc
  function docNhan() {
    if (s[i] === "−" || s[i] === "-") {
      i++;
      const giaTri = docNhan();
      return giaTri === null ? null : -giaTri;
    }
    if (s[i] === "+") {
      i++;
      return docNhan();
    }
    if (s[i] === "(") {
      i++;
      const giaTri = docCongTru();
      if (giaTri === null || s[i] !== ")") return null;
      i++;
      return giaTri;
    }
    return docSo();
  }

  // Nhân, chia, chia lấy dư (độ ưu tiên cao hơn cộng trừ)
  function docNhanChia() {
    let trai = docNhan();
    if (trai === null) return null;
    while (i < s.length && (s[i] === "×" || s[i] === "÷" || s[i] === "%")) {
      const phep = s[i];
      i++;
      const phai = docNhan();
      if (phai === null) return null;
      if (phep === "×") {
        trai *= phai;
      } else if (phep === "÷") {
        if (phai === 0) return null;
        trai /= phai;
      } else {
        trai %= phai;
      }
    }
    return trai;
  }

  // Cộng, trừ
  function docCongTru() {
    let trai = docNhanChia();
    if (trai === null) return null;
    while (i < s.length && (s[i] === "+" || s[i] === "−" || s[i] === "-")) {
      const phep = s[i];
      i++;
      const phai = docNhanChia();
      if (phai === null) return null;
      trai = phep === "+" ? trai + phai : trai - phai;
    }
    return trai;
  }

  const ketQua = docCongTru();
  if (ketQua === null || i !== s.length || !Number.isFinite(ketQua)) return null;
  return ketQua;
}

function demNgoac() {
  let mo = 0;
  let dong = 0;
  for (const kyTu of bieuThuc) {
    if (kyTu === "(") mo++;
    if (kyTu === ")") dong++;
  }
  return { mo, dong };
}

// Phần số đang nhập (nằm sau phép toán hoặc dấu ngoặc gần nhất)
function soDangNhap() {
  return bieuThuc.split(/[+−×÷%()]/).pop();
}

// Sau khi bấm "=": nhập số mới thì bắt đầu biểu thức mới, nhập phép toán thì tính tiếp từ kết quả
function datLaiSauKetQua(kyTu) {
  if (!vuaTinh) return;
  if (CAC_PHEP_TOAN.includes(kyTu)) {
    bieuThuc = manHinhKetQua.textContent === "Lỗi" ? "" : manHinhKetQua.textContent;
  } else {
    bieuThuc = "";
    manHinhKetQua.textContent = "0";
  }
  vuaTinh = false;
}

function themNgoacMo() {
  const kyTuCuoi = bieuThuc.slice(-1);
  bieuThuc += /[0-9.)]/.test(kyTuCuoi) ? "×(" : "(";
}

function themNgoacDong() {
  const { mo, dong } = demNgoac();
  const kyTuCuoi = bieuThuc.slice(-1);
  if (mo > dong && /[0-9.)]/.test(kyTuCuoi)) {
    bieuThuc += ")";
  }
}

// Nút "( )" thông minh: tự mở ngoặc hoặc đóng ngoặc khi còn ngoặc chưa đóng
function themDauNgoac() {
  datLaiSauKetQua("(");
  const { mo, dong } = demNgoac();
  const kyTuCuoi = bieuThuc.slice(-1);
  if (mo > dong && /[0-9.)]/.test(kyTuCuoi)) {
    bieuThuc += ")";
  } else {
    themNgoacMo();
  }
  capNhatPhepTinh();
}

function tinhKetQua() {
  if (bieuThuc === "") return;

  let chuoiTinh = bieuThuc;
  const { mo, dong } = demNgoac();
  if (mo > dong) chuoiTinh += ")".repeat(mo - dong);
  while (chuoiTinh !== "" && CAC_PHEP_TOAN.includes(chuoiTinh.slice(-1))) {
    chuoiTinh = chuoiTinh.slice(0, -1);
  }
  if (chuoiTinh === "") return;

  const giaTri = tinhBieuThuc(chuoiTinh);
  bieuThuc = chuoiTinh;
  capNhatPhepTinh();

  if (giaTri === null) {
    manHinhKetQua.textContent = "Lỗi";
  } else {
    manHinhKetQua.textContent = dinhDangKetQua(giaTri);
  }
  vuaTinh = true;
}

function themKyTu(kyTu) {
  if (kyTu === "C") {
    bieuThuc = "";
    vuaTinh = false;
    manHinhKetQua.textContent = "0";
    capNhatPhepTinh();
    return;
  }
  if (kyTu === "=") {
    tinhKetQua();
    return;
  }
  if (kyTu === "( )") {
    themDauNgoac();
    return;
  }

  datLaiSauKetQua(kyTu);

  const kyTuCuoi = bieuThuc.slice(-1);

  if (CAC_PHEP_TOAN.includes(kyTu)) {
    if (bieuThuc === "" && kyTu !== "−") return;
    if (CAC_PHEP_TOAN.includes(kyTuCuoi)) {
      // Thay thế phép toán vừa bấm nhầm
      bieuThuc = bieuThuc.slice(0, -1) + kyTu;
    } else if (kyTuCuoi === "(" && kyTu !== "−") {
      return;
    } else {
      bieuThuc += kyTu;
    }
  } else if (kyTu === ".") {
    const soHienTai = soDangNhap();
    if (soHienTai.includes(".")) return;
    bieuThuc += soHienTai === "" ? "0." : ".";
  } else if (kyTu === "(") {
    themNgoacMo();
  } else if (kyTu === ")") {
    themNgoacDong();
  } else {
    bieuThuc += kyTu;
  }

  capNhatPhepTinh();
}

function xoaKyTuCuoi() {
  if (vuaTinh) {
    bieuThuc = "";
    vuaTinh = false;
    manHinhKetQua.textContent = "0";
  } else {
    bieuThuc = bieuThuc.slice(0, -1);
  }
  capNhatPhepTinh();
}

// Nhấp nháy nút tương ứng khi gõ phím
function nhayNut(kyTu) {
  const giaTriNut = kyTu === "(" || kyTu === ")" ? "( )" : kyTu;
  const nut = bangNut.querySelector(`button[data-gia-tri="${giaTriNut}"]`);
  if (!nut) return;
  nut.classList.add("bam");
  setTimeout(function () {
    nut.classList.remove("bam");
  }, 130);
}

// Xử lý bấm nút bằng chuột / chạm
bangNut.addEventListener("click", function (suKien) {
  const nut = suKien.target.closest("button");
  if (!nut) return;
  themKyTu(nut.dataset.giaTri);
});

// Ánh xạ phím bàn phím sang ký tự trên máy tính
const BAN_PHIM_DAC_BIET = {
  "*": "×",
  x: "×",
  X: "×",
  "/": "÷",
  "-": "−",
  ",": ".",
  Enter: "=",
  "=": "=",
  Escape: "C",
  c: "C",
  C: "C"
};

document.addEventListener("keydown", function (suKien) {
  if (suKien.ctrlKey || suKien.altKey || suKien.metaKey) return;

  if (suKien.key === "Backspace") {
    suKien.preventDefault();
    xoaKyTuCuoi();
    return;
  }

  let kyTu = null;
  if (/^[0-9]$/.test(suKien.key)) {
    kyTu = suKien.key;
  } else if (suKien.key in BAN_PHIM_DAC_BIET) {
    kyTu = BAN_PHIM_DAC_BIET[suKien.key];
  } else if (["+", "%", "(", ")", "."].includes(suKien.key)) {
    kyTu = suKien.key;
  }

  if (kyTu === null) return;
  suKien.preventDefault();
  themKyTu(kyTu);
  nhayNut(kyTu);
});
