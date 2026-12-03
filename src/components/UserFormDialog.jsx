// S04 · Hộp thoại thêm / sửa người dùng (dùng chung 1 form).
import { useState } from "react";
import Dialog from "./Dialog";
import { addUser, updateUser } from "../services/userAdminApi";

function UserFormDialog({ user, onClose, onSaved }) {
  const isEdit = !!user; // có user truyền vào = đang sửa
  const [form, setForm] = useState({
    taiKhoan: user?.taiKhoan || "",
    matKhau: "",
    hoTen: user?.hoTen || "",
    email: user?.email || "",
    soDT: user?.soDT || "",
    maLoaiNguoiDung: user?.maLoaiNguoiDung || "HV",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.taiKhoan.trim() || !form.hoTen.trim() || !form.email.trim()) {
      setError("Vui lòng nhập đủ tài khoản, họ tên và email.");
      return;
    }
    setLoading(true);
    const request = isEdit ? updateUser(form) : addUser(form);
    request
      .then(() => onSaved())
      .catch((err) => setError(String(err.response?.data || "Lưu thất bại.")))
      .finally(() => setLoading(false));
  }

  return (
    <Dialog title={isEdit ? "Sửa người dùng" : "Thêm người dùng"} onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Tài khoản
          <input
            name="taiKhoan"
            value={form.taiKhoan}
            onChange={handleChange}
            disabled={isEdit} /* sửa thì không đổi tài khoản */
          />
        </label>
        <label>
          Mật khẩu {isEdit && "(để trống nếu không đổi)"}
          <input type="password" name="matKhau" value={form.matKhau} onChange={handleChange} />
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
          Loại người dùng
          <select name="maLoaiNguoiDung" value={form.maLoaiNguoiDung} onChange={handleChange}>
            <option value="HV">Học viên</option>
            <option value="GV">Giáo vụ</option>
          </select>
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

export default UserFormDialog;
