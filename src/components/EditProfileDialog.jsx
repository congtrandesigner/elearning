// S15 · Hộp thoại sửa thông tin cá nhân.
import { useState } from "react";
import Dialog from "./Dialog";
import { updateMyInfo } from "../services/userApi";
import { isEmail, isEmpty } from "../utils/validators";

function EditProfileDialog({ user, onClose, onSaved }) {
  const [form, setForm] = useState({
    taiKhoan: user.taiKhoan,
    hoTen: user.hoTen || "",
    email: user.email || "",
    soDT: user.soDT || "",
    matKhau: "", // để trống = giữ mật khẩu cũ
    maLoaiNguoiDung: user.maLoaiNguoiDung,
    maNhom: user.maNhom || "GP01",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (isEmpty(form.hoTen) || isEmpty(form.email)) {
      setError("Vui lòng nhập họ tên và email.");
      return;
    }
    if (!isEmail(form.email)) {
      setError("Email không hợp lệ.");
      return;
    }
    if (form.matKhau && form.matKhau.length < 6) {
      setError("Mật khẩu mới ít nhất 6 ký tự.");
      return;
    }
    setLoading(true);
    updateMyInfo(form)
      .then(() => {
        // Cập nhật lại phiên đang lưu để header hiện tên mới
        const updated = { ...user, ...form };
        delete updated.matKhau;
        localStorage.setItem("user", JSON.stringify(updated));
        onSaved(updated);
      })
      .catch((err) => setError(String(err.response?.data || "Cập nhật thất bại.")))
      .finally(() => setLoading(false));
  }

  return (
    <Dialog title="Sửa thông tin cá nhân" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Tài khoản
          <input value={form.taiKhoan} disabled />
        </label>
        <label>
          Họ tên
          <input name="hoTen" value={form.hoTen} onChange={handleChange} />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} />
        </label>
        <label>
          Số điện thoại
          <input name="soDT" value={form.soDT} onChange={handleChange} />
        </label>
        <label>
          Mật khẩu mới (để trống nếu không đổi)
          <input type="password" name="matKhau" value={form.matKhau} onChange={handleChange} />
        </label>

        {error && <p className="form__error">{error}</p>}

        <div className="form__actions">
          <button type="button" className="btn-text" onClick={onClose}>
            Hủy
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Đang lưu..." : "Lưu"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

export default EditProfileDialog;
