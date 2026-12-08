// S07 · Hộp thoại thêm / sửa khóa học (kèm chọn danh mục và tải ảnh).
import { useEffect, useState } from "react";
import Dialog from "./Dialog";
import { getCategories } from "../services/courseApi";
import { addCourse, updateCourse, uploadCourseImage } from "../services/courseAdminApi";

function CourseFormDialog({ course, onClose, onSaved }) {
  const isEdit = !!course;
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    maKhoaHoc: course?.maKhoaHoc || "",
    tenKhoaHoc: course?.tenKhoaHoc || "",
    // API thật dùng "maDanhMucKhoahoc" (h thường); đọc cả 2 cách cho chắc
    maDanhMucKhoaHoc:
      course?.danhMucKhoaHoc?.maDanhMucKhoahoc ||
      course?.danhMucKhoaHoc?.maDanhMucKhoaHoc ||
      "",
    moTa: course?.moTa || "",
    hinhAnh: course?.hinhAnh || "",
    // Giữ nguyên khi sửa; khi thêm mới sẽ được tự điền ở tầng API
    ngayTao: course?.ngayTao || "",
    taiKhoanNguoiTao: course?.nguoiTao || course?.taiKhoanNguoiTao || "",
    luotXem: course?.luotXem || 0,
    danhGia: course?.danhGia || 0,
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(course?.hinhAnh || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Tải danh mục cho ô chọn
  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data))
      .catch(() => setCategories([]));
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Chọn ảnh -> kiểm tra dung lượng rồi xem trước
  function handleFile(e) {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 1024 * 1024) {
      setError("Ảnh vượt quá 1 MB.");
      e.target.value = ""; // bỏ chọn file quá lớn
      return;
    }
    setError("");
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.maKhoaHoc.trim() || !form.tenKhoaHoc.trim() || !form.maDanhMucKhoaHoc) {
      setError("Vui lòng nhập mã, tên khóa học và chọn danh mục.");
      return;
    }
    setLoading(true);
    // Khi chạy demo, gắn luôn ảnh xem trước để hiển thị
    const payload = { ...form, hinhAnh: preview || form.hinhAnh };
    const request = isEdit ? updateCourse(payload) : addCourse(payload);
    request
      .then(() => {
        // Nếu có chọn file thì tải ảnh lên (API thật)
        if (file) return uploadCourseImage(file, form.tenKhoaHoc).catch(() => {});
      })
      .then(() => onSaved())
      .catch((err) => setError(String(err.response?.data || "Lưu thất bại.")))
      .finally(() => setLoading(false));
  }

  return (
    <Dialog title={isEdit ? "Sửa khóa học" : "Thêm khóa học"} onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Mã khóa học
          <input name="maKhoaHoc" value={form.maKhoaHoc} onChange={handleChange} disabled={isEdit} />
        </label>
        <label>
          Tên khóa học
          <input name="tenKhoaHoc" value={form.tenKhoaHoc} onChange={handleChange} />
        </label>
        <label>
          Danh mục
          <select name="maDanhMucKhoaHoc" value={form.maDanhMucKhoaHoc} onChange={handleChange}>
            <option value="">-- Chọn danh mục --</option>
            {categories.map((cat) => (
              <option key={cat.maDanhMuc} value={cat.maDanhMuc}>
                {cat.tenDanhMuc}
              </option>
            ))}
          </select>
        </label>
        <label>
          Mô tả
          <textarea name="moTa" rows={4} value={form.moTa} onChange={handleChange} />
        </label>
        <label>
          Hình ảnh (JPG/PNG, tối đa 1 MB)
          <input type="file" accept="image/*" onChange={handleFile} />
        </label>
        {preview && <img src={preview} alt="Xem trước" className="form__preview" />}

        {error && <p className="form__error">{error}</p>}

        <div className="form__actions">
          <button type="button" className="btn-text" onClick={onClose}>Hủy</button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Đang lưu..." : "Lưu"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

export default CourseFormDialog;
