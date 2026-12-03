// Khai báo các đường dẫn (route) của app.
// 2 phần: trang học viên (công khai) và trang quản trị /admin (chỉ GV).
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ToastProvider } from "./components/Toast";
import StudentLayout from "./components/StudentLayout";
import AdminLayout from "./components/AdminLayout";

// Trang học viên
import HomePage from "./pages/HomePage";
import CourseListPage from "./pages/CourseListPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

// Trang quản trị
import UsersPage from "./pages/admin/UsersPage";
import CoursesPage from "./pages/admin/CoursesPage";
import EnrollByCoursePage from "./pages/admin/EnrollByCoursePage";
import EnrollByUserPage from "./pages/admin/EnrollByUserPage";

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
      <Routes>
        {/* Phần học viên: dùng chung layout có header + footer */}
        <Route element={<StudentLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/danh-muc/:maDanhMuc" element={<CourseListPage />} />
          <Route path="/tim-kiem" element={<CourseListPage />} />
          <Route path="/khoa-hoc/:maKhoaHoc" element={<CourseDetailPage />} />
          <Route path="/thong-tin-ca-nhan" element={<ProfilePage />} />
        </Route>

        {/* Trang đăng nhập dạng full page (dùng khi vào /admin mà chưa đăng nhập) */}
        <Route path="/dang-nhap" element={<LoginPage />} />

        {/* Phần quản trị: layout sidebar riêng. TODO: thêm kiểm tra quyền GV */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="nguoi-dung" element={<UsersPage />} />
          <Route path="khoa-hoc" element={<CoursesPage />} />
          <Route path="ghi-danh/khoa-hoc" element={<EnrollByCoursePage />} />
          <Route path="ghi-danh/hoc-vien" element={<EnrollByUserPage />} />
        </Route>

        {/* Không tìm thấy trang */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
