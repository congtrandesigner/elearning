// API quản lý người dùng (phía Giáo vụ). Mọi call cần đăng nhập GV.
// Có hỗ trợ dữ liệu demo khi chưa có token.
import axiosClient, { USE_MOCK } from "./axiosClient";
import { demoUsers } from "../mock/data";

const MA_NHOM = "GP01";

// Bản sao danh sách demo để thêm/sửa/xóa trong lúc chạy demo
let mockUsers = [...demoUsers];

function fakeResponse(data) {
  return Promise.resolve({ data });
}

// Lấy / tìm kiếm danh sách người dùng
export function getUsers(tuKhoa = "") {
  if (USE_MOCK) {
    const tu = tuKhoa.toLowerCase();
    const list = mockUsers.filter(
      (u) =>
        u.taiKhoan.toLowerCase().includes(tu) ||
        (u.hoTen || "").toLowerCase().includes(tu)
    );
    return fakeResponse(list);
  }
  // Có từ khóa thì dùng API tìm kiếm, không thì lấy tất cả
  if (tuKhoa) {
    return axiosClient.get("/api/QuanLyNguoiDung/TimKiemNguoiDung", {
      params: { MaNhom: MA_NHOM, tuKhoa },
    });
  }
  return axiosClient.get("/api/QuanLyNguoiDung/LayDanhSachNguoiDung", {
    params: { MaNhom: MA_NHOM },
  });
}

// Thêm người dùng
export function addUser(form) {
  if (USE_MOCK) {
    mockUsers = [{ ...form, maNhom: MA_NHOM }, ...mockUsers];
    return fakeResponse({ message: "Thêm demo thành công" });
  }
  return axiosClient.post("/api/QuanLyNguoiDung/ThemNguoiDung", {
    ...form,
    maNhom: MA_NHOM,
  });
}

// Cập nhật người dùng
export function updateUser(form) {
  if (USE_MOCK) {
    mockUsers = mockUsers.map((u) =>
      u.taiKhoan === form.taiKhoan ? { ...u, ...form } : u
    );
    return fakeResponse({ message: "Cập nhật demo thành công" });
  }
  return axiosClient.put("/api/QuanLyNguoiDung/CapNhatThongTinNguoiDung", form);
}

// Xóa người dùng theo tài khoản
export function deleteUser(taiKhoan) {
  if (USE_MOCK) {
    mockUsers = mockUsers.filter((u) => u.taiKhoan !== taiKhoan);
    return fakeResponse({ message: "Đã xóa (demo)" });
  }
  return axiosClient.delete("/api/QuanLyNguoiDung/XoaNguoiDung", {
    params: { TaiKhoan: taiKhoan },
  });
}
