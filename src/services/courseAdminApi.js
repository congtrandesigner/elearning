// API quản lý khóa học (phía Giáo vụ). Có hỗ trợ dữ liệu demo.
import axiosClient, { USE_MOCK } from "./axiosClient";
import { demoCourses } from "../mock/data";

const MA_NHOM = "GP01";

// Bản sao danh sách để thêm/sửa/xóa khi chạy demo
let mockCourses = [...demoCourses];

function fakeResponse(data) {
  return Promise.resolve({ data });
}

// Ngày hôm nay theo định dạng dd/MM/yyyy (API yêu cầu)
function today() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

// Tài khoản GV đang đăng nhập (dùng làm người tạo khóa học)
function currentAccount() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.taiKhoan || "";
  } catch {
    return "";
  }
}

// Bổ sung các field API bắt buộc mà form không nhập trực tiếp
function fullPayload(form) {
  return {
    ...form,
    maNhom: MA_NHOM,
    ngayTao: form.ngayTao || today(),
    taiKhoanNguoiTao: form.taiKhoanNguoiTao || currentAccount(),
    luotXem: form.luotXem || 0,
    danhGia: form.danhGia || 0,
  };
}

// Lấy / tìm kiếm danh sách khóa học (cho trang quản trị)
export function getAdminCourses(tenKhoaHoc = "") {
  if (USE_MOCK) {
    const tu = tenKhoaHoc.toLowerCase();
    return fakeResponse(
      mockCourses.filter((c) => c.tenKhoaHoc.toLowerCase().includes(tu))
    );
  }
  return axiosClient.get("/api/QuanLyKhoaHoc/LayDanhSachKhoaHoc", {
    params: { MaNhom: MA_NHOM, tenKhoaHoc },
  });
}

// Thêm khóa học
export function addCourse(form) {
  if (USE_MOCK) {
    mockCourses = [{ ...form, luotXem: 0 }, ...mockCourses];
    return fakeResponse({ message: "Thêm demo thành công" });
  }
  return axiosClient.post("/api/QuanLyKhoaHoc/ThemKhoaHoc", fullPayload(form));
}

// Cập nhật khóa học
export function updateCourse(form) {
  if (USE_MOCK) {
    mockCourses = mockCourses.map((c) =>
      c.maKhoaHoc === form.maKhoaHoc ? { ...c, ...form } : c
    );
    return fakeResponse({ message: "Cập nhật demo thành công" });
  }
  return axiosClient.put("/api/QuanLyKhoaHoc/CapNhatKhoaHoc", fullPayload(form));
}

// Xóa khóa học
export function deleteCourse(maKhoaHoc) {
  if (USE_MOCK) {
    mockCourses = mockCourses.filter((c) => c.maKhoaHoc !== maKhoaHoc);
    return fakeResponse({ message: "Đã xóa (demo)" });
  }
  return axiosClient.delete("/api/QuanLyKhoaHoc/XoaKhoaHoc", {
    params: { maKhoaHoc },
  });
}

// Tải ảnh khóa học lên (gọi sau khi lưu). Dùng FormData.
export function uploadCourseImage(file, tenKhoaHoc) {
  if (USE_MOCK) return fakeResponse({ message: "Tải ảnh demo thành công" });
  const data = new FormData();
  data.append("file", file);
  data.append("tenKhoaHoc", tenKhoaHoc);
  return axiosClient.post("/api/QuanLyKhoaHoc/UploadHinhAnhKhoaHoc", data);
}
