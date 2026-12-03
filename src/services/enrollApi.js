// API ghi danh / hủy ghi danh khóa học (phía học viên).
import axiosClient, { USE_MOCK } from "./axiosClient";

function fakeResponse(data) {
  return Promise.resolve({ data });
}

// Học viên đăng ký (ghi danh) 1 khóa học
export function registerCourse(maKhoaHoc, taiKhoan) {
  if (USE_MOCK) return fakeResponse({ message: "Ghi danh demo thành công" });
  return axiosClient.post("/api/QuanLyKhoaHoc/DangKyKhoaHoc", {
    maKhoaHoc,
    taiKhoan,
  });
}

// Học viên hủy đăng ký 1 khóa học
export function cancelCourse(maKhoaHoc, taiKhoan) {
  if (USE_MOCK) return fakeResponse({ message: "Đã hủy (demo)" });
  return axiosClient.post("/api/QuanLyKhoaHoc/HuyGhiDanh", {
    maKhoaHoc,
    taiKhoan,
  });
}
