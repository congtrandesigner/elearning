// S01 Đăng nhập + S13 Đăng ký (gộp 1 trang, chuyển qua lại bằng nút).
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login, register } from "../services/userApi";
import logo from "../assets/logo.png";
import { useToast } from "../components/Toast";
import { isEmail, isEmpty } from "../utils/validators";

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
  const [errors, setErrors] = useState({}); // lỗi theo từng ô (khi đăng ký)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Kiểm tra dữ liệu trước khi gửi
  function validate() {
    const err = {};
    if (isEmpty(form.taiKhoan)) err.taiKhoan = "Vui lòng nhập tài khoản.";
    if (isEmpty(form.matKhau)) err.matKhau = "Vui lòng nhập mật khẩu.";
    else if (mode === "register" && form.matKhau.length < 6)
      err.matKhau = "Mật khẩu ít nhất 6 ký tự.";
    if (mode === "register") {
      if (isEmpty(form.hoTen)) err.hoTen = "Vui lòng nhập họ tên.";
      if (isEmpty(form.email)) err.email = "Vui lòng nhập email.";
      else if (!isEmail(form.email)) err.email = "Email không hợp lệ.";
    }
    return err;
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

    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) return;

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
          {errors.taiKhoan && <span className="field-error">{errors.taiKhoan}</span>}
        </label>

        <label>
          Mật khẩu
          <input
            type="password"
            name="matKhau"
            value={form.matKhau}
            onChange={handleChange}
          />
          {errors.matKhau && <span className="field-error">{errors.matKhau}</span>}
        </label>

        {/* Các trường chỉ có khi đăng ký */}
        {mode === "register" && (
          <>
            <label>
              Họ tên
              <input name="hoTen" value={form.hoTen} onChange={handleChange} />
              {errors.hoTen && <span className="field-error">{errors.hoTen}</span>}
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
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
