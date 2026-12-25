//Lấy các phần tử HTML
const form= document.getElementById("form-lich");

const inputNgay= document.getElementById("form-ngay");
const inputThang= document.getElementById("form-thang");
const inputNam= document.getElementById("form-nam");

const nam = document.getElementById("nam");
const thang = document.getElementById("thang");
const ngay = document.getElementById("ngay");
const thu = document.getElementById("thu");

const loiChao = document.getElementById("loi-chao");

//Hàm hiển thị lời chào theo giờ thực tế
function hienthiLoiChao(){
    const gioHienTai=new Date().getHours(); 

    if(gioHienTai<12){
        loiChao.textContent="Chào buổi sáng!"
    }
    else if(gioHienTai<18){
        loiChao.textContent="Chào buổi chiều!"
    }
    else{
        loiChao.textContent="Chào buổi tối!"
    }
}

function hienThiLich(day,month,year){
    // Tạo đối tượng Date
    const ngayThang=new Date(year, month -1, day);

    // Định dạng thứ bằng tiếng Việt
    const dinhDangThu=new Intl.DateTimeFormat(
        'vi-VN',
        {weekday:'long'}
    );

    const tenThu=dinhDangThu.format(ngayThang);

    // Cập nhật thông tin lên tờ lịch
    nam.textContent=year;
    thang.textContent="Tháng"+month;
    ngay.textContent=day;
    thu.textContent=tenThu.charAt(0).toUpperCase()+tenThu.slice(1);
}

//Xử lý sự kiện gửi biểu mẫu 
form.addEventListener("submit", function(event) {

    //Ngăn trình duyệt tải lại trang
    event.preventDefault();

    //Lấy giá trị từ các ô nhập 
    const day= Number(inputNgay.value); 
    const month= Number(inputThang.value);
    const year= Number(inputNam.value);

    //Kiểm tra dữ liệu nhập 
    if (
        !Number.isInteger(day) ||
        !Number.isInteger(month) ||
        !Number.isInteger(year) ||
        day < 1 ||
        month < 1 || month > 12 ||
        year < 1
    ) {
        alert("Vui lòng nhập ngày, tháng, năm hợp lệ!");
        return;
    }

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

    // Cập nhật tờ lịch
    hienThiLich(day, month, year);

});

//Hiển thị lời chào khi mở trang
hienThiLoiChao();
