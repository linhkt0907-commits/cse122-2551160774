// Mảng dữ liệu đối tượng mô tả 6 kỳ quan thiên nhiên Việt Nam
const danhSachKyQuan = [
  {
    ten: "Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    anh: "images/1-vinh-ha-long.jpg"
  },
  {
    ten: "Hang Sơn Đoòng",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    anh: "images/2-son-doong.jpg"
  },
  {
    ten: "Thác Bản Giốc",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    anh: "images/3-thac-ban-gioc.jpg"
  },
  {
    ten: "Fansipan",
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    anh: "images/4-fansipan.jpg"
  },
  {
    ten: "Đồng bằng sông Cửu Long",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    anh: "images/5-mekong.jpg"
  },
  {
    ten: "Động Phong Nha",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    anh: "images/6-phong-nha.jpg"
  }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

// Kết xuất mỗi kỳ quan thành một thẻ <article class="the">
function taoTheKyQuan(kyQuan, viTri) {
  const the = document.createElement("article");
  the.className = "the";

  const anh = document.createElement("img");
  anh.src = kyQuan.anh;
  anh.alt = kyQuan.ten;
  anh.width = 400;
  anh.height = 150;
  anh.loading = "lazy";

  const ten = document.createElement("h2");
  ten.className = "ten";
  ten.textContent = `${viTri + 1}. ${kyQuan.ten}`;

  const moTa = document.createElement("p");
  moTa.className = "mo-ta";
  moTa.textContent = kyQuan.moTa;

  the.append(anh, ten, moTa);
  return the;
}

danhSachKyQuan.forEach(function (kyQuan, viTri) {
  luoiKyQuan.appendChild(taoTheKyQuan(kyQuan, viTri));
});
