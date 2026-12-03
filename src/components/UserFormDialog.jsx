// S04 · Hộp thoại thêm / sửa người dùng (dùng chung 1 form).
import { useState } from "react";
import Dialog from "./Dialog";
import { addUser, updateUser } from "../services/userAdminApi";
import { isEmail, isPhone, isEmpty } from "../utils/validators";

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
  const [errors, setErrors] = useState({}); // lỗi theo từng ô

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Kiểm tra dữ liệu, trả về object lỗi theo từng ô
  function validate() {
    const err = {};
    if (isEmpty(form.taiKhoan)) err.taiKhoan = "Vui lòng nhập tài khoản.";
    if (!isEdit && isEmpty(form.matKhau)) err.matKhau = "Vui lòng nhập mật khẩu.";
    else if (form.matKhau && form.matKhau.length < 6) err.matKhau = "Mật khẩu ít nhất 6 ký tự.";
    if (isEmpty(form.hoTen)) err.hoTen = "Vui lòng nhập họ tên.";
    if (isEmpty(form.email)) err.email = "Vui lòng nhập email.";
    else if (!isEmail(form.email)) err.email = "Email không hợp lệ.";
    if (form.soDT && !isPhone(form.soDT)) err.soDT = "Số điện thoại 10-11 chữ số.";
    return err;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) return; // còn lỗi thì dừng

    setLoading(true);
    const request = isEdit ? updateUser(form) : addUser(form);
    request
      .then(() => onSaved())
      .catch((err2) => setError(String(err2.response?.data || "Lưu thất bại.")))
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
          {errors.taiKhoan && <span className="field-error">{errors.taiKhoan}</span>}
        </label>
        <label>
          Mật khẩu {isEdit && "(để trống nếu không đổi)"}
          <input type="password" name="matKhau" value={form.matKhau} onChange={handleChange} />
          {errors.matKhau && <span className="field-error">{errors.matKhau}</span>}
        </label>
        <label>
          Họ tên
          <input name="hoTen" value={form.hoTen} onChange={handleChange} />
          {errors.hoTen && <span className="field-error">{errors.hoTen}</span>}
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <label>
          Số điện thoại
          <input name="soDT" value={form.soDT} onChange={handleChange} />
          {errors.soDT && <span className="field-error">{errors.soDT}</span>}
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
