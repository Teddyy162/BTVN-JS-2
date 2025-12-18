//bài 1
document.querySelector('#btnTinh_bt1').onclick = () => {
    //input n: number
    let n = +document.querySelector('#soN_1').value;
    //output: tong: number
    let tong = 0;
    //process
    let sohang = 0;
    while (sohang <= n) {
        tong += sohang;
        sohang++;
    }
    document.querySelector('#ketQua_bt1').innerHTML = tong;
}

//Bài 2
// Mảng lưu các số mà người dùng đã nhập
let mangSo = [];

// Bắt sự kiện khi bấm nút
document.querySelector('#btnTinh_bt2').onclick = function () {
    const input = document.querySelector('#soN_2');
    const giaTri = Number(input.value);

    // Kiểm tra dữ liệu nhập
    if (input.value.trim() === "" || isNaN(giaTri)) {
        document.querySelector('#ketQua_bt2').innerHTML =
            "Vui lòng nhập một số hợp lệ!";
        return;
    }

    // Thêm số vào mảng
    mangSo.push(giaTri);

    // Đếm số dương trong mảng
    let demSoDuong = 0;
    for (let i = 0; i < mangSo.length; i++) {
        if (mangSo[i] > 0) {
            demSoDuong++;
        }
    }

    // Hiển thị kết quả
    document.querySelector('#ketQua_bt2').innerHTML =
        "Mảng hiện tại: [" + mangSo.join(", ") + "]<br>" +
        "Có " + demSoDuong + " số dương trong mảng.";
};



//Bài 3
// Mảng lưu các số cho bài 3
let mangSo3 = [];

document.querySelector('#btnTinh_bt3').onclick = function () {
    const input = document.querySelector('#soN_3');
    const giaTri = Number(input.value);

    // Kiểm tra dữ liệu nhập
    if (input.value.trim() === "" || isNaN(giaTri)) {
        document.querySelector('#ketQua_bt3').innerHTML =
            "Vui lòng nhập một số hợp lệ!";
        return;
    }

    // Thêm số vào mảng
    mangSo3.push(giaTri);

    // Tìm số nhỏ nhất trong mảng
    let min = mangSo3[0];
    for (let i = 1; i < mangSo3.length; i++) {
        if (mangSo3[i] < min) {
            min = mangSo3[i];
        }
    }

    // Hiển thị kết quả
    document.querySelector('#ketQua_bt3').innerHTML =
        "Mảng hiện tại: [" + mangSo3.join(", ") + "]<br>" +
        "Số nhỏ nhất trong mảng là: " + min;
};


//Bài 4: tìm số dương nhỏ nhất trong mảng
// Mảng lưu các số cho bài 4
let mangSo4 = [];

document.getElementById("btnTinh_bt4").onclick = function () {
    const input = document.getElementById("soN_4");
    const giaTri = Number(input.value);

    // Kiểm tra dữ liệu nhập
    if (input.value.trim() === "" || isNaN(giaTri)) {
        document.getElementById("ketQua_bt4").innerHTML =
            "Vui lòng nhập một số hợp lệ!";
        return;
    }

    // Thêm số vào mảng
    mangSo4.push(giaTri);

    // Tìm số dương nhỏ nhất trong mảng
    let minDuong = null; // chưa có số dương

    for (let i = 0; i < mangSo4.length; i++) {
        if (mangSo4[i] > 0) {                // chỉ xét số dương
            if (minDuong === null || mangSo4[i] < minDuong) {
                minDuong = mangSo4[i];
            }
        }
    }

    // Hiển thị kết quả
    let ketQua;
    if (minDuong === null) {
        ketQua = "Trong mảng chưa có số dương nào.";
    } else {
        ketQua = "Số dương nhỏ nhất trong mảng là: " + minDuong;
    }

    document.getElementById("ketQua_bt4").innerHTML =
        "Mảng hiện tại: [" + mangSo4.join(", ") + "]<br>" + ketQua;

    // Xóa ô nhập để nhập tiếp
    input.value = "";
    input.focus();
};


//bài 5: tìm số chẵn cuối cùng
// Mảng lưu các số cho bài 5
let mangSo5 = [];

document.querySelector('#btnTinh_bt5').onclick = function () {
    const input = document.querySelector('#soN_5');
    const giaTri = Number(input.value);

    // Kiểm tra dữ liệu nhập
    if (input.value.trim() === "" || isNaN(giaTri)) {
        document.querySelector('#ketQua_bt5').innerHTML =
            "Vui lòng nhập một số hợp lệ!";
        return;
    }

    // Thêm số vào mảng
    mangSo5.push(giaTri);

    // Tìm số chẵn cuối cùng trong mảng
    let soChanCuoi = -1; // mặc định -1 nếu không có số chẵn
    for (let i = mangSo5.length - 1; i >= 0; i--) {
        if (mangSo5[i] % 2 === 0) {
            soChanCuoi = mangSo5[i];
            break; // gặp số chẵn đầu tiên từ cuối mảng -> dừng
        }
    }

    // Hiển thị kết quả
    const ketQua = soChanCuoi === -1
        ? "Không có số chẵn nào trong mảng."
        : "Số chẵn cuối cùng trong mảng là: " + soChanCuoi;

    document.querySelector('#ketQua_bt5').innerHTML =
        "Mảng hiện tại: [" + mangSo5.join(", ") + "]<br>" + ketQua;

    // Xóa ô nhập để nhập tiếp
    input.value = "";
    input.focus();
};




//bài 7:
// Mảng lưu các số cho bài 7
let mangSo7 = [];

document.querySelector('#btnTinh_bt7').onclick = function () {
    const input = document.querySelector('#soN_7');
    const giaTri = Number(input.value);

    // Kiểm tra dữ liệu nhập
    if (input.value.trim() === "" || isNaN(giaTri)) {
        document.querySelector('#ketQua_bt7').innerHTML =
            "Vui lòng nhập một số hợp lệ!";
        return;
    }

    // Thêm số vào mảng
    mangSo7.push(giaTri);

    // Sắp xếp tăng dần (thay đổi luôn mảng gốc)
    mangSo7.sort(function (a, b) {
        return a - b;
    });

    // Hiển thị kết quả
    document.querySelector('#ketQua_bt7').innerHTML =
        "Mảng sau khi sắp xếp tăng dần: [" + mangSo7.join(", ") + "]";

    // Xóa ô nhập để nhập tiếp
    input.value = "";
    input.focus();
};

//bài 8
// Mảng lưu các số cho bài 8
let mangSo8 = [];

// Hàm kiểm tra số nguyên tố
function laSoNguyenTo(n) {
    if (n < 2 || !Number.isInteger(n)) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

document.querySelector('#btnTinh_bt8').onclick = function () {
    const input = document.querySelector('#soN_8');
    const giaTri = Number(input.value);

    // Kiểm tra dữ liệu nhập
    if (input.value.trim() === "" || isNaN(giaTri)) {
        document.querySelector('#ketQua_bt8').innerHTML =
            "Vui lòng nhập một số hợp lệ!";
        return;
    }

    // Thêm số vào mảng
    mangSo8.push(giaTri);

    // Tìm số nguyên tố đầu tiên trong mảng
    let soNguyenToDauTien = null;
    for (let i = 0; i < mangSo8.length; i++) {
        if (laSoNguyenTo(mangSo8[i])) {
            soNguyenToDauTien = mangSo8[i];
            break;
        }
    }

    // Hiển thị kết quả
    let ketQua;
    if (soNguyenToDauTien === null) {
        ketQua = "Trong mảng chưa có số nguyên tố nào.";
    } else {
        ketQua = "Số nguyên tố đầu tiên trong mảng là: " + soNguyenToDauTien;
    }

    document.querySelector('#ketQua_bt8').innerHTML =
        "Mảng hiện tại: [" + mangSo8.join(", ") + "]<br>" + ketQua;

    // Xóa ô nhập để nhập tiếp
    input.value = "";
    input.focus();
};


//bài 9:
// Mảng lưu các số cho bài 9
let mangSo9 = [];

document.querySelector('#btnTinh_bt9').onclick = function () {
    const input = document.querySelector('#soN_9');
    const giaTri = Number(input.value);

    // Kiểm tra dữ liệu nhập
    if (input.value.trim() === "" || isNaN(giaTri)) {
        document.querySelector('#ketQua_bt9').innerHTML =
            "Vui lòng nhập một số hợp lệ!";
        return;
    }

    // Thêm số vào mảng
    mangSo9.push(giaTri);

    // Đếm số nguyên trong mảng
    let demSoNguyen = 0;
    for (let i = 0; i < mangSo9.length; i++) {
        if (Number.isInteger(mangSo9[i])) {
            demSoNguyen++;
        }
    }

    // Hiển thị kết quả
    document.querySelector('#ketQua_bt9').innerHTML =
        "Mảng hiện tại: [" + mangSo9.join(", ") + "]<br>" +
        "Có " + demSoNguyen + " số nguyên trong mảng.";

    // Xóa ô nhập để nhập tiếp
    input.value = "";
    input.focus();
};

//bài 10
// Mảng lưu các số cho bài 10
let mangSo10 = [];

document.querySelector('#btnTinh_bt10').onclick = function () {
    const input = document.getElementById("soN_10");
    const giaTri = Number(input.value);

    // Kiểm tra dữ liệu nhập
    if (input.value.trim() === "" || isNaN(giaTri)) {
        document.querySelector('#ketQua_bt10').innerHTML =
            "Vui lòng nhập một số hợp lệ!";
        return;
    }

    // Thêm số vào mảng
    mangSo10.push(giaTri);

    // Đếm số âm và số dương (bỏ qua số 0)
    let demDuong = 0;
    let demAm = 0;

    for (let i = 0; i < mangSo10.length; i++) {
        if (mangSo10[i] > 0) demDuong++;
        else if (mangSo10[i] < 0) demAm++;
    }

    // So sánh
    let thongBao;
    if (demDuong > demAm) {
        thongBao = "Số dương nhiều hơn số âm.";
    } else if (demDuong < demAm) {
        thongBao = "Số âm nhiều hơn số dương.";
    } else {
        thongBao = "Số âm và số dương bằng nhau.";
    }

    // Hiển thị kết quả
    document.querySelector('#ketQua_bt10').innerHTML =
        "Mảng hiện tại: [" + mangSo10.join(", ") + "]<br>" +
        "Số dương: " + demDuong + " | Số âm: " + demAm + "<br>" +
        thongBao;

    // Xóa ô nhập để nhập tiếp
    input.value = "";
    input.focus();
};