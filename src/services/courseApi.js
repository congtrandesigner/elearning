// Các hàm gọi API liên quan tới khóa học.
// Tên endpoint lấy từ đề bài (dev-handoff.md) - nhớ kiểm tra lại trên Swagger.
import axiosClient from "./axiosClient";

const MA_NHOM = "GP01"; // mã nhóm cố định theo đề

// Lấy danh mục khóa học (Backend, Frontend, ...)
export function getCategories() {
  return axiosClient.get("/api/QuanLyKhoaHoc/LayDanhMucKhoaHoc");
}

// Lấy danh sách khóa học, có thể tìm theo tên
export function getCourses(tenKhoaHoc = "") {
  return axiosClient.get("/api/QuanLyKhoaHoc/LayDanhSachKhoaHoc", {
    params: { MaNhom: MA_NHOM, tenKhoaHoc },
  });
}

// Lấy khóa học theo danh mục
export function getCoursesByCategory(maDanhMuc) {
  return axiosClient.get("/api/QuanLyKhoaHoc/LayKhoaHocTheoDanhMuc", {
    params: { maDanhMuc, MaNhom: MA_NHOM },
  });
}

// Lấy chi tiết 1 khóa học
export function getCourseDetail(maKhoaHoc) {
  return axiosClient.get("/api/QuanLyKhoaHoc/LayThongTinKhoaHoc", {
    params: { maKhoaHoc },
  });
}
