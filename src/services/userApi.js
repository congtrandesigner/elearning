// API tài khoản: đăng nhập, đăng ký, xem/sửa thông tin cá nhân.
import axiosClient from "./axiosClient";

const MA_NHOM = "GP01";

// Đăng nhập -> trả về thông tin user + accessToken
export function login(taiKhoan, matKhau) {
  return axiosClient.post("/api/QuanLyNguoiDung/DangNhap", {
    taiKhoan,
    matKhau,
  });
}

// Đăng ký tài khoản học viên (HV)
export function register(form) {
  return axiosClient.post("/api/QuanLyNguoiDung/DangKy", {
    taiKhoan: form.taiKhoan,
    matKhau: form.matKhau,
    hoTen: form.hoTen,
    soDT: form.soDT,
    email: form.email,
    maLoaiNguoiDung: "HV",
    maNhom: MA_NHOM,
  });
}

// Lấy thông tin tài khoản đang đăng nhập (kèm danh sách khóa học)
export function getMyInfo() {
  return axiosClient.post("/api/QuanLyNguoiDung/ThongTinTaiKhoan");
}

// Cập nhật thông tin cá nhân
export function updateMyInfo(form) {
  return axiosClient.put("/api/QuanLyNguoiDung/CapNhatThongTinNguoiDung", form);
}
