// Khung chung cho các trang học viên: header (logo + tìm kiếm + đăng nhập) và footer.
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.png";
import { useToast } from "./Toast";

function StudentLayout() {
  const navigate = useNavigate();
  const toast = useToast();
  const [keyword, setKeyword] = useState("");

  // Lấy thông tin đăng nhập đang lưu (nếu có)
  const userJson = localStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;

  // Bấm tìm kiếm -> sang trang kết quả. Bỏ qua nếu ô tìm kiếm trống.
  function handleSearch(e) {
    e.preventDefault();
    const q = keyword.trim();
    if (!q) return;
    navigate(`/tim-kiem?q=${encodeURIComponent(q)}`);
  }

  function handleLogout() {
    localStorage.removeItem("user");
    navigate("/");
    toast("Đã đăng xuất");
  }

  return (
    <div className="student-layout">
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="site-header__logo">
            <img src={logo} alt="CyberSoft E-learning" />
          </Link>

          <form className="site-header__search" onSubmit={handleSearch}>
            <span className="icon">search</span>
            <input
              type="text"
              placeholder="Tìm khóa học..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </form>

          <nav className="site-header__nav">
            {user ? (
              <>
                {/* GV có thêm lối vào trang quản trị */}
                {user.maLoaiNguoiDung === "GV" && (
                  <Link to="/admin/nguoi-dung">Trang quản trị</Link>
                )}
                <Link to="/thong-tin-ca-nhan">{user.hoTen || user.taiKhoan}</Link>
                <button type="button" className="btn-text" onClick={handleLogout}>
                  Đăng xuất
                </button>
              </>
            ) : (
              <Link to="/dang-nhap" className="btn-primary">
                Đăng nhập
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <img src={logo} alt="CyberSoft" className="site-footer__logo" />
          <p>© {new Date().getFullYear()} CyberSoft E-learning. Đồ án cuối khóa.</p>
        </div>
      </footer>
    </div>
  );
}

export default StudentLayout;
