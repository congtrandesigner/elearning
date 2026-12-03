// API tài khoản: đăng nhập, đăng ký, xem/sửa thông tin cá nhân.
// Có hỗ trợ chế độ demo khi chưa có token.
import axiosClient, { USE_MOCK } from "./axiosClient";
import { demoLogin, demoCourses } from "../mock/data";

const MA_NHOM = "GP01";

function fakeResponse(data) {
  return Promise.resolve({ data });
}

// Đăng nhập -> trả về thông tin user + accessToken
export function login(taiKhoan, matKhau) {
  if (USE_MOCK) {
    // Chế độ demo: chấp nhận mọi tài khoản. "gv" -> Giáo vụ, còn lại -> Học viên.
    if (!taiKhoan) return Promise.reject(new Error("Thiếu tài khoản"));
    return fakeResponse(demoLogin(taiKhoan));
  }
  return axiosClient.post("/api/QuanLyNguoiDung/DangNhap", {
    taiKhoan,
    matKhau,
  });
}

// Đăng ký tài khoản học viên (HV)
export function register(form) {
  if (USE_MOCK) return fakeResponse({ message: "Đăng ký demo thành công" });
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
  if (USE_MOCK) {
    const userJson = localStorage.getItem("user");
    const user = userJson ? JSON.parse(userJson) : demoLogin("hocvien");
    // Gắn vài khóa học demo đã ghi danh để xem thử tab "Khóa học của tôi"
    return fakeResponse({
      ...user,
      chiTietKhoaHocGhiDanh: demoCourses.slice(0, 3),
    });
  }
  return axiosClient.post("/api/QuanLyNguoiDung/ThongTinTaiKhoan");
}

// Cập nhật thông tin cá nhân
export function updateMyInfo(form) {
  if (USE_MOCK) return fakeResponse({ ...form });
  return axiosClient.put("/api/QuanLyNguoiDung/CapNhatThongTinNguoiDung", form);
}
