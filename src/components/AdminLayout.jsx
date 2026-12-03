// Khung chung cho trang quản trị: sidebar bên trái + nội dung bên phải.
// TODO: kiểm tra quyền GV, nếu không phải GV thì chuyển sang trang 403.
import { Outlet, Link } from "react-router-dom";

function AdminLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* TODO (S02): sidebar đầy đủ */}
      <aside style={{ width: 260, padding: 16, borderRight: "1px solid #ddd" }}>
        <h3>Quản trị</h3>
        <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Link to="/admin/nguoi-dung">Quản lý người dùng</Link>
          <Link to="/admin/khoa-hoc">Quản lý khóa học</Link>
          <Link to="/admin/ghi-danh/khoa-hoc">Ghi danh theo khóa học</Link>
          <Link to="/admin/ghi-danh/hoc-vien">Ghi danh theo học viên</Link>
          <Link to="/">← Về trang học viên</Link>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: 16 }}>
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
