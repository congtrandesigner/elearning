// Khung chung cho các trang học viên: header ở trên, nội dung ở giữa, footer ở dưới.
// Outlet là nơi hiển thị trang con (Trang chủ, Danh sách khóa học, ...).
import { Outlet, Link } from "react-router-dom";

function StudentLayout() {
  return (
    <div>
      {/* TODO (S16): header đầy đủ - logo, menu, ô tìm kiếm, đăng nhập/đăng ký */}
      <header style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
        <Link to="/">E-learning CyberSoft</Link>
      </header>

      <main>
        <Outlet />
      </main>

      {/* TODO (S16): footer đầy đủ */}
      <footer style={{ padding: 16, borderTop: "1px solid #ddd" }}>
        © CyberSoft
      </footer>
    </div>
  );
}

export default StudentLayout;
