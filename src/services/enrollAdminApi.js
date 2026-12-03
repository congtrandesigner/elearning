// API ghi danh phía Giáo vụ (S08 theo khóa học, S09 theo học viên).
// Có hỗ trợ dữ liệu demo bằng một "sổ ghi danh" trong bộ nhớ.
import axiosClient, { USE_MOCK } from "./axiosClient";
import { demoUsers, demoCourses } from "../mock/data";

function fakeResponse(data) {
  return Promise.resolve({ data });
}

// Sổ ghi danh demo: mỗi dòng {taiKhoan, maKhoaHoc, trangThai: "cho" | "duyet"}
let mockEnroll = [
  { taiKhoan: "hv001", maKhoaHoc: "REACT01", trangThai: "cho" },
  { taiKhoan: "hv002", maKhoaHoc: "REACT01", trangThai: "duyet" },
  { taiKhoan: "hv003", maKhoaHoc: "NODE01", trangThai: "cho" },
];

const hvUsers = () => demoUsers.filter((u) => u.maLoaiNguoiDung === "HV");

// ---- S08: theo khóa học ----
export function getPendingStudents(maKhoaHoc) {
  if (USE_MOCK) {
    const taiKhoans = mockEnroll
      .filter((e) => e.maKhoaHoc === maKhoaHoc && e.trangThai === "cho")
      .map((e) => e.taiKhoan);
    return fakeResponse(hvUsers().filter((u) => taiKhoans.includes(u.taiKhoan)));
  }
  return axiosClient.post("/api/QuanLyNguoiDung/LayDanhSachHocVienChoXetDuyet", { MaKhoaHoc: maKhoaHoc });
}

export function getEnrolledStudents(maKhoaHoc) {
  if (USE_MOCK) {
    const taiKhoans = mockEnroll
      .filter((e) => e.maKhoaHoc === maKhoaHoc && e.trangThai === "duyet")
      .map((e) => e.taiKhoan);
    return fakeResponse(hvUsers().filter((u) => taiKhoans.includes(u.taiKhoan)));
  }
  return axiosClient.post("/api/QuanLyNguoiDung/LayDanhSachHocVienKhoaHoc", { MaKhoaHoc: maKhoaHoc });
}

export function getNotEnrolledStudents(maKhoaHoc) {
  if (USE_MOCK) {
    const taiKhoans = mockEnroll
      .filter((e) => e.maKhoaHoc === maKhoaHoc)
      .map((e) => e.taiKhoan);
    return fakeResponse(hvUsers().filter((u) => !taiKhoans.includes(u.taiKhoan)));
  }
  return axiosClient.post("/api/QuanLyNguoiDung/LayDanhSachNguoiDungChuaGhiDanh", { MaKhoaHoc: maKhoaHoc });
}

// ---- S09: theo học viên ----
export function getPendingCourses(taiKhoan) {
  if (USE_MOCK) {
    const maList = mockEnroll
      .filter((e) => e.taiKhoan === taiKhoan && e.trangThai === "cho")
      .map((e) => e.maKhoaHoc);
    return fakeResponse(demoCourses.filter((c) => maList.includes(c.maKhoaHoc)));
  }
  return axiosClient.post("/api/QuanLyNguoiDung/LayDanhSachKhoaHocChoXetDuyet", { taiKhoan });
}

export function getApprovedCourses(taiKhoan) {
  if (USE_MOCK) {
    const maList = mockEnroll
      .filter((e) => e.taiKhoan === taiKhoan && e.trangThai === "duyet")
      .map((e) => e.maKhoaHoc);
    return fakeResponse(demoCourses.filter((c) => maList.includes(c.maKhoaHoc)));
  }
  return axiosClient.post("/api/QuanLyNguoiDung/LayDanhSachKhoaHocDaXetDuyet", { taiKhoan });
}

export function getNotEnrolledCourses(taiKhoan) {
  if (USE_MOCK) {
    const maList = mockEnroll
      .filter((e) => e.taiKhoan === taiKhoan)
      .map((e) => e.maKhoaHoc);
    return fakeResponse(demoCourses.filter((c) => !maList.includes(c.maKhoaHoc)));
  }
  return axiosClient.post("/api/QuanLyNguoiDung/LayDanhSachKhoaHocChuaGhiDanh", { taiKhoan });
}

// ---- Hành động: duyệt/ghi danh và hủy/từ chối ----
export function approveEnroll(maKhoaHoc, taiKhoan) {
  if (USE_MOCK) {
    const row = mockEnroll.find((e) => e.maKhoaHoc === maKhoaHoc && e.taiKhoan === taiKhoan);
    if (row) row.trangThai = "duyet";
    else mockEnroll.push({ maKhoaHoc, taiKhoan, trangThai: "duyet" });
    return fakeResponse({ message: "OK (demo)" });
  }
  return axiosClient.post("/api/QuanLyKhoaHoc/GhiDanhKhoaHoc", { maKhoaHoc, taiKhoan });
}

export function cancelEnroll(maKhoaHoc, taiKhoan) {
  if (USE_MOCK) {
    mockEnroll = mockEnroll.filter((e) => !(e.maKhoaHoc === maKhoaHoc && e.taiKhoan === taiKhoan));
    return fakeResponse({ message: "OK (demo)" });
  }
  return axiosClient.post("/api/QuanLyKhoaHoc/HuyGhiDanh", { maKhoaHoc, taiKhoan });
}
