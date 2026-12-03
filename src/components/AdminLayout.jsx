// Khung trang quản trị (S02): sidebar + nội dung. Chỉ Giáo vụ (GV) được vào.
// Màn hình nhỏ: sidebar ẩn thành drawer, mở bằng nút ☰.
import { useState } from "react";
import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function AdminLayout() {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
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

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <div className="admin-layout">
      {/* Nền mờ khi mở drawer trên mobile */}
      {drawerOpen && <div className="admin-scrim" onClick={closeDrawer} />}

      <aside className={"admin-sidebar" + (drawerOpen ? " is-open" : "")}>
        <Link to="/" className="admin-sidebar__logo" onClick={closeDrawer}>
          <img src={logo} alt="CyberSoft" />
        </Link>
        <nav className="admin-sidebar__nav" onClick={closeDrawer}>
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
        <Link to="/" className="admin-sidebar__back" onClick={closeDrawer}>
          <span className="icon">arrow_back</span> Về trang học viên
        </Link>
      </aside>

      <div className="admin-content">
        {/* Thanh trên cùng chỉ hiện ở màn hình nhỏ: nút mở menu */}
        <div className="admin-topbar">
          <button type="button" className="admin-topbar__menu" onClick={() => setDrawerOpen(true)}>
            <span className="icon">menu</span>
          </button>
          <img src={logo} alt="CyberSoft" className="admin-topbar__logo" />
        </div>

        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
