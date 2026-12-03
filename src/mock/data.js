// Dữ liệu demo dùng khi CHƯA có TokenCybersoft (chạy thử giao diện).
// Khi .env có token hợp lệ thì app tự dùng API thật, không đụng tới file này.
// Ảnh dùng picsum.photos (ảnh ngẫu nhiên theo seed) cho giống thật.

export const demoCategories = [
  { maDanhMuc: "BackEnd", tenDanhMuc: "Lập trình Backend" },
  { maDanhMuc: "FrontEnd", tenDanhMuc: "Lập trình Frontend" },
  { maDanhMuc: "FullStack", tenDanhMuc: "Lập trình Full Stack" },
  { maDanhMuc: "DiDong", tenDanhMuc: "Lập trình Di động" },
  { maDanhMuc: "TuDuy", tenDanhMuc: "Tư duy lập trình" },
];

// Tạo nhanh 1 khóa học demo
function course(ma, ten, danhMuc, tenDanhMuc, luotXem, moTa) {
  return {
    maKhoaHoc: ma,
    tenKhoaHoc: ten,
    hinhAnh: `https://picsum.photos/seed/${ma}/640/360`,
    luotXem,
    moTa,
    danhMucKhoaHoc: { maDanhMucKhoaHoc: danhMuc, tenDanhMucKhoaHoc: tenDanhMuc },
  };
}

export const demoCourses = [
  course("REACT01", "Lập trình React từ cơ bản đến nâng cao", "FrontEnd", "Lập trình Frontend", 1250, "Khóa học React đầy đủ: component, hook, router, gọi API và quản lý state. Phù hợp người mới bắt đầu."),
  course("NODE01", "Node.js & Express API", "BackEnd", "Lập trình Backend", 980, "Xây dựng REST API với Node.js, Express và cơ sở dữ liệu. Thực hành qua dự án thực tế."),
  course("JAVA01", "Lập trình Java Web", "BackEnd", "Lập trình Backend", 1430, "Java core, Spring Boot và xây dựng web động. Nền tảng vững cho backend."),
  course("HTML01", "HTML5 & CSS3 cho người mới", "FrontEnd", "Lập trình Frontend", 2100, "Học làm giao diện web chuẩn responsive từ con số 0 với HTML và CSS hiện đại."),
  course("FULL01", "Full Stack JavaScript", "FullStack", "Lập trình Full Stack", 870, "Kết hợp React + Node.js xây dựng ứng dụng hoàn chỉnh từ frontend đến backend."),
  course("REACTNATIVE", "React Native - Lập trình app di động", "DiDong", "Lập trình Di động", 640, "Viết ứng dụng iOS/Android bằng React Native, chia sẻ code đa nền tảng."),
  course("PYTHON01", "Python cơ bản", "TuDuy", "Tư duy lập trình", 1890, "Làm quen lập trình với Python: biến, vòng lặp, hàm và giải thuật cơ bản."),
  course("JS01", "JavaScript nền tảng", "FrontEnd", "Lập trình Frontend", 2340, "Nắm chắc JavaScript: DOM, sự kiện, bất đồng bộ, ES6+ trước khi học framework."),
  course("DB01", "Cơ sở dữ liệu SQL", "BackEnd", "Lập trình Backend", 760, "Thiết kế và truy vấn cơ sở dữ liệu quan hệ với SQL, từ cơ bản đến nâng cao."),
];

// Danh sách người dùng demo (cho trang quản trị).
export const demoUsers = [
  { taiKhoan: "hv001", hoTen: "Nguyễn Văn An", email: "an@gmail.com", soDT: "0901111111", maLoaiNguoiDung: "HV", maNhom: "GP01" },
  { taiKhoan: "hv002", hoTen: "Trần Thị Bình", email: "binh@gmail.com", soDT: "0902222222", maLoaiNguoiDung: "HV", maNhom: "GP01" },
  { taiKhoan: "hv003", hoTen: "Lê Hoàng Cường", email: "cuong@gmail.com", soDT: "0903333333", maLoaiNguoiDung: "HV", maNhom: "GP01" },
  { taiKhoan: "gv001", hoTen: "Phạm Thu Hà", email: "ha@cybersoft.edu.vn", soDT: "0904444444", maLoaiNguoiDung: "GV", maNhom: "GP01" },
  { taiKhoan: "hv004", hoTen: "Võ Minh Dũng", email: "dung@gmail.com", soDT: "0905555555", maLoaiNguoiDung: "HV", maNhom: "GP01" },
];

// Tài khoản demo để đăng nhập thử (mật khẩu bất kỳ).
// taiKhoan "gv" -> Giáo vụ (vào được trang quản trị), còn lại -> Học viên.
export function demoLogin(taiKhoan) {
  const isGV = taiKhoan.toLowerCase() === "gv";
  return {
    taiKhoan,
    hoTen: isGV ? "Giáo vụ Demo" : "Học viên Demo",
    email: `${taiKhoan}@demo.com`,
    soDT: "0900000000",
    maLoaiNguoiDung: isGV ? "GV" : "HV",
    maNhom: "GP01",
    accessToken: "demo-token", // chỉ là chuỗi giả cho chế độ demo
  };
}
