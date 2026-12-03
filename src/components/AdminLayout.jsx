// Khung trang quản trị (S02): sidebar + nội dung. Chỉ Giáo vụ (GV) được vào.
import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function AdminLayout() {
  const navigate = useNavigate();
  const userJson = localStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;

  // Chưa đăng nhập -> sang trang đăng nhập
  if (!user) {
    navigate("/dang-nhap");
    return null;
  }

  // Đã đăng nhập nhưng không phải GV -> báo không có quyền (403)
  if (user.maLoaiNguoiDung !== "GV") {
    return (
      <div className="state-msg" style={{ padding: 40, alignItems: "center" }}>
        <h1>403 - Bạn không có quyền truy cập</h1>
        <p>Trang quản trị chỉ dành cho tài khoản Giáo vụ.</p>
        <Link to="/" className="btn-primary">Về trang học viên</Link>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-sidebar__logo">
          <img src={logo} alt="CyberSoft" />
        </Link>
        <nav className="admin-sidebar__nav">
          <NavLink to="/admin/nguoi-dung">
            <span className="icon">group</span> Quản lý người dùng
          </NavLink>
          <NavLink to="/admin/khoa-hoc">
            <span className="icon">school</span> Quản lý khóa học
          </NavLink>
          <NavLink to="/admin/ghi-danh/khoa-hoc">
            <span className="icon">how_to_reg</span> Ghi danh theo khóa học
          </NavLink>
          <NavLink to="/admin/ghi-danh/hoc-vien">
            <span className="icon">person</span> Ghi danh theo học viên
          </NavLink>
        </nav>
        <Link to="/" className="admin-sidebar__back">
          <span className="icon">arrow_back</span> Về trang học viên
        </Link>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
