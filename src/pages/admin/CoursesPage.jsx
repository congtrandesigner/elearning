// S06 · Quản lý khóa học: bảng + tìm kiếm + thêm/sửa/xóa.
import { useEffect, useState } from "react";
import { getAdminCourses, deleteCourse } from "../../services/courseAdminApi";
import CourseFormDialog from "../../components/CourseFormDialog";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useToast } from "../../components/Toast";

function CoursesPage() {
  const toast = useToast();
  const [courses, setCourses] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [editing, setEditing] = useState(null); // course đang sửa, hoặc {} khi thêm
  const [deleting, setDeleting] = useState(null);

  function loadData() {
    setLoading(true);
    setError(false);
    getAdminCourses(keyword)
      .then((res) => setCourses(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    loadData();
  }

  function handleDelete() {
    return deleteCourse(deleting.maKhoaHoc).then(() => {
      setDeleting(null);
      loadData();
      toast("Đã xóa khóa học");
    });
  }

  return (
    <div className="admin-page">
      <div className="admin-page__head">
        <h1>Quản lý khóa học</h1>
        <button type="button" className="btn-primary" onClick={() => setEditing({})}>
          <span className="icon">add</span> Thêm khóa học
        </button>
      </div>

      <form className="admin-toolbar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Tìm theo tên khóa học..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit" className="btn-primary">Tìm</button>
      </form>

      {loading && <p className="state-msg">Đang tải...</p>}

      {error && (
        <div className="state-msg">
          <p>Không tải được danh sách.</p>
          <button type="button" className="btn-primary" onClick={loadData}>Thử lại</button>
        </div>
      )}

      {!loading && !error && courses.length === 0 && (
        <p className="state-msg">Không có khóa học nào.</p>
      )}

      {!loading && !error && courses.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Ảnh</th>
                <th>Mã</th>
                <th>Tên khóa học</th>
                <th>Danh mục</th>
                <th>Lượt xem</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.maKhoaHoc}>
                  <td>
                    <img className="table__thumb" src={c.hinhAnh} alt="" onError={(e) => (e.target.style.visibility = "hidden")} />
                  </td>
                  <td>{c.maKhoaHoc}</td>
                  <td className="table__title">{c.tenKhoaHoc}</td>
                  <td>{c.danhMucKhoaHoc?.tenDanhMucKhoaHoc || ""}</td>
                  <td>{c.luotXem ?? 0}</td>
                  <td className="table__actions">
                    <button type="button" title="Sửa" onClick={() => setEditing(c)}>
                      <span className="icon">edit</span>
                    </button>
                    <button type="button" title="Xóa" onClick={() => setDeleting(c)}>
                      <span className="icon">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <CourseFormDialog
          course={editing.maKhoaHoc ? editing : null}
          onClose={() => setEditing(null)}
          onSaved={() => {
            toast(editing.maKhoaHoc ? "Đã cập nhật khóa học" : "Đã thêm khóa học");
            setEditing(null);
            loadData();
          }}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Xóa khóa học"
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}

export default CoursesPage;
