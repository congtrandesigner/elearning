// S01 Đăng nhập + S13 Đăng ký (gộp 1 trang, chuyển qua lại bằng nút).
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login, register } from "../services/userApi";
import logo from "../assets/logo.png";
import { useToast } from "../components/Toast";

function LoginPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [form, setForm] = useState({
    taiKhoan: "",
    matKhau: "",
    hoTen: "",
    email: "",
    soDT: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Sau khi đăng nhập thành công: lưu phiên và điều hướng
  function onLoggedIn(user) {
    localStorage.setItem("user", JSON.stringify(user));
    toast(mode === "register" ? "Đăng ký thành công" : "Đăng nhập thành công");
    if (user.maLoaiNguoiDung === "GV") {
      navigate("/admin/nguoi-dung"); // GV vào trang quản trị
    } else {
      navigate("/"); // học viên về trang chủ
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Kiểm tra cơ bản
    if (!form.taiKhoan.trim() || !form.matKhau.trim()) {
      setError("Vui lòng nhập tài khoản và mật khẩu.");
      return;
    }

    setLoading(true);
    if (mode === "login") {
      login(form.taiKhoan, form.matKhau)
        .then((res) => onLoggedIn(res.data))
        .catch(() => setError("Tài khoản hoặc mật khẩu không đúng."))
        .finally(() => setLoading(false));
    } else {
      // Đăng ký xong thì tự đăng nhập (theo UF09)
      register(form)
        .then(() => login(form.taiKhoan, form.matKhau))
        .then((res) => onLoggedIn(res.data))
        .catch((err) => {
          const text = err.response?.data || "Đăng ký thất bại.";
          setError(String(text));
        })
        .finally(() => setLoading(false));
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <Link to="/">
          <img src={logo} alt="CyberSoft" className="auth-card__logo" />
        </Link>

        <h1>{mode === "login" ? "Đăng nhập" : "Đăng ký"}</h1>

        <label>
          Tài khoản
          <input name="taiKhoan" value={form.taiKhoan} onChange={handleChange} />
        </label>

        <label>
          Mật khẩu
          <input
            type="password"
            name="matKhau"
            value={form.matKhau}
            onChange={handleChange}
          />
        </label>

        {/* Các trường chỉ có khi đăng ký */}
        {mode === "register" && (
          <>
            <label>
              Họ tên
              <input name="hoTen" value={form.hoTen} onChange={handleChange} />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </label>
            <label>
              Số điện thoại
              <input name="soDT" value={form.soDT} onChange={handleChange} />
            </label>
          </>
        )}

        {error && <p className="auth-card__error">{error}</p>}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading
            ? "Đang xử lý..."
            : mode === "login"
            ? "Đăng nhập"
            : "Đăng ký"}
        </button>

        {/* Chuyển qua lại giữa đăng nhập / đăng ký */}
        <p className="auth-card__switch">
          {mode === "login" ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
          <button
            type="button"
            className="btn-text"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Đăng ký" : "Đăng nhập"}
          </button>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
