// Các hàm gọi API liên quan tới khóa học.
// Tên endpoint lấy từ đề bài (dev-handoff.md) - nhớ kiểm tra lại trên Swagger.
// Nếu chưa có token (USE_MOCK = true) thì trả về dữ liệu demo.
import axiosClient, { USE_MOCK } from "./axiosClient";
import { demoCategories, demoCourses } from "../mock/data";

const MA_NHOM = "GP01"; // mã nhóm cố định theo đề

// Giả lập 1 phản hồi API ({ data }) từ dữ liệu demo
function fakeResponse(data) {
  return Promise.resolve({ data });
}

// Lấy danh mục khóa học (Backend, Frontend, ...)
export function getCategories() {
  if (USE_MOCK) return fakeResponse(demoCategories);
  return axiosClient.get("/api/QuanLyKhoaHoc/LayDanhMucKhoaHoc");
}

// Lấy danh sách khóa học, có thể tìm theo tên
export function getCourses(tenKhoaHoc = "") {
  if (USE_MOCK) {
    const tu = tenKhoaHoc.toLowerCase();
    const list = demoCourses.filter((c) =>
      c.tenKhoaHoc.toLowerCase().includes(tu)
    );
    return fakeResponse(list);
  }
  return axiosClient.get("/api/QuanLyKhoaHoc/LayDanhSachKhoaHoc", {
    params: { MaNhom: MA_NHOM, tenKhoaHoc },
  });
}

// Lấy khóa học theo danh mục
export function getCoursesByCategory(maDanhMuc) {
  if (USE_MOCK) {
    const list = demoCourses.filter(
      (c) => c.danhMucKhoaHoc.maDanhMucKhoaHoc === maDanhMuc
    );
    return fakeResponse(list);
  }
  return axiosClient.get("/api/QuanLyKhoaHoc/LayKhoaHocTheoDanhMuc", {
    params: { maDanhMuc, MaNhom: MA_NHOM },
  });
}

// Lấy chi tiết 1 khóa học
export function getCourseDetail(maKhoaHoc) {
  if (USE_MOCK) {
    const found = demoCourses.find((c) => c.maKhoaHoc === maKhoaHoc);
    return fakeResponse(found || null);
  }
  return axiosClient.get("/api/QuanLyKhoaHoc/LayThongTinKhoaHoc", {
    params: { maKhoaHoc },
  });
}
