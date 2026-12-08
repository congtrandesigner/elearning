// S06 · Quản lý khóa học: bảng + tìm kiếm + thêm/sửa/xóa.
import { useEffect, useState } from "react";
import { getAdminCourses, deleteCourse } from "../../services/courseAdminApi";
import CourseFormDialog from "../../components/CourseFormDialog";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useToast } from "../../components/Toast";

const PAGE_SIZE = 10; // số khóa học mỗi trang

// Đổi ngày về dạng dd/mm/yyyy cho dễ đọc
function formatDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d)) return value;
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

function CoursesPage() {
  const toast = useToast();
  const [courses, setCourses] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [editing, setEditing] = useState(null); // course đang sửa, hoặc {} khi thêm
  const [deleting, setDeleting] = useState(null);

  function loadData() {
    setLoading(true);
    setError(false);
    getAdminCourses()
      .then((res) => setCourses(res.data.filter((c) => c.maKhoaHoc)))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleDelete() {
    return deleteCourse(deleting.maKhoaHoc).then(() => {
      setDeleting(null);
      loadData();
      toast("Đã xóa khóa học");
    });
  }

  // Lọc theo tên (tìm kiếm ngay khi gõ) rồi cắt theo trang
  const filtered = courses.filter((c) =>
    (c.tenKhoaHoc || "").toLowerCase().includes(keyword.trim().toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1;
  const start = (page - 1) * PAGE_SIZE;
  const pageCourses = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div className="admin-page">
      <div className="admin-page__head">
        <div>
          <h1>Danh sách khóa học</h1>
          <p className="admin-page__sub">Quản lý thông tin và hình ảnh các khóa học.</p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setEditing({})}>
          <span className="icon">add</span> Thêm khóa học
        </button>
      </div>

      <div className="table-card">
        <div className="table-card__head">
          <div className="search-box">
            <span className="icon">search</span>
            <input
              type="text"
              placeholder="Tìm theo tên khóa học"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setPage(1); // về trang 1 mỗi khi đổi từ khóa
              }}
            />
          </div>
          <span className="table-card__count">{filtered.length} khóa học</span>
        </div>

        {loading && <p className="state-msg">Đang tải...</p>}

        {error && (
          <div className="state-msg">
            <p>Không tải được danh sách.</p>
            <button type="button" className="btn-primary" onClick={loadData}>Thử lại</button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <p className="state-msg">Không có khóa học nào.</p>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Ảnh</th>
                    <th>Mã khóa học</th>
                    <th>Tên khóa học</th>
                    <th>Danh mục</th>
                    <th>Nhóm</th>
                    <th>Ngày tạo</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {pageCourses.map((c) => (
                    <tr key={c.maKhoaHoc}>
                      <td>
                        {c.hinhAnh ? (
                          <img
                            className="table__thumb"
                            src={c.hinhAnh}
                            alt=""
                            onError={(e) => {
                              // Ảnh lỗi -> hiện ô placeholder
                              e.target.style.display = "none";
                              e.target.nextSibling.style.display = "flex";
                            }}
                          />
                        ) : null}
                        <span
                          className="table__thumb table__thumb--empty"
                          style={{ display: c.hinhAnh ? "none" : "flex" }}
                        >
                          <span className="icon">image</span>
                        </span>
                      </td>
                      <td className="table__code">{c.maKhoaHoc}</td>
                      <td className="table__title">{c.tenKhoaHoc}</td>
                      <td>
                        {c.danhMucKhoaHoc?.tenDanhMucKhoaHoc ? (
                          <span className="chip chip--sm">
                            {c.danhMucKhoaHoc.tenDanhMucKhoaHoc}
                          </span>
                        ) : (
                          ""
                        )}
                      </td>
                      <td>{c.maNhom || ""}</td>
                      <td>{formatDate(c.ngayTao)}</td>
                      <td className="table__actions">
                        <button type="button" title="Sửa" onClick={() => setEditing(c)}>
                          <span className="icon">edit</span>
                        </button>
                        <button
                          type="button"
                          className="is-danger"
                          title="Xóa"
                          onClick={() => setDeleting(c)}
                        >
                          <span className="icon">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="table-card__foot">
              <span className="table-card__range">
                Hiển thị {start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} trong {filtered.length}
              </span>

              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    type="button"
                    className="pagination__arrow"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                  >
                    <span className="icon">chevron_left</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      type="button"
                      key={p}
                      className={"pagination__page" + (p === page ? " is-active" : "")}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="pagination__arrow"
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                  >
                    <span className="icon">chevron_right</span>
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>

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
