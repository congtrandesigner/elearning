// API ghi danh / hủy ghi danh khóa học (phía học viên).
import axiosClient from "./axiosClient";

// Học viên đăng ký (ghi danh) 1 khóa học
export function registerCourse(maKhoaHoc, taiKhoan) {
  return axiosClient.post("/api/QuanLyKhoaHoc/DangKyKhoaHoc", {
    maKhoaHoc,
    taiKhoan,
  });
}

// Học viên hủy đăng ký 1 khóa học
export function cancelCourse(maKhoaHoc, taiKhoan) {
  return axiosClient.post("/api/QuanLyKhoaHoc/HuyGhiDanh", {
    maKhoaHoc,
    taiKhoan,
  });
}
