// S03 · Quản lý người dùng: bảng + tìm kiếm + thêm/sửa/xóa.
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers, deleteUser } from "../../services/userAdminApi";
import UserFormDialog from "../../components/UserFormDialog";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useToast } from "../../components/Toast";

function UsersPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [users, setUsers] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [editing, setEditing] = useState(null); // user đang sửa, hoặc {} khi thêm
  const [deleting, setDeleting] = useState(null); // user đang chờ xóa

  function loadData() {
    setLoading(true);
    setError(false);
    getUsers(keyword)
      .then((res) => setUsers(res.data))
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
    return deleteUser(deleting.taiKhoan).then(() => {
      setDeleting(null);
      loadData();
      toast("Đã xóa người dùng");
    });
  }

  return (
    <div className="admin-page">
      <div className="admin-page__head">
        <h1>Quản lý người dùng</h1>
        <button type="button" className="btn-primary" onClick={() => setEditing({})}>
          <span className="icon">add</span> Thêm người dùng
        </button>
      </div>

      {/* Thanh tìm kiếm */}
      <form className="admin-toolbar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Tìm theo tài khoản hoặc họ tên..."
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

      {!loading && !error && users.length === 0 && (
        <p className="state-msg">Không có người dùng nào.</p>
      )}

      {!loading && !error && users.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Tài khoản</th>
                <th>Họ tên</th>
                <th>Email</th>
                <th>Số điện thoại</th>
                <th>Loại</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.taiKhoan}>
                  <td>{u.taiKhoan}</td>
                  <td>{u.hoTen}</td>
                  <td>{u.email}</td>
                  <td>{u.soDT}</td>
                  <td>{u.maLoaiNguoiDung === "GV" ? "Giáo vụ" : "Học viên"}</td>
                  <td className="table__actions">
                    <button
                      type="button"
                      title="Ghi danh"
                      onClick={() => navigate(`/admin/ghi-danh/hoc-vien?taiKhoan=${u.taiKhoan}`)}
                    >
                      <span className="icon">how_to_reg</span>
                    </button>
                    <button type="button" title="Sửa" onClick={() => setEditing(u)}>
                      <span className="icon">edit</span>
                    </button>
                    <button type="button" title="Xóa" onClick={() => setDeleting(u)}>
                      <span className="icon">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Thêm / sửa */}
      {editing && (
        <UserFormDialog
          user={editing.taiKhoan ? editing : null}
          onClose={() => setEditing(null)}
          onSaved={() => {
            toast(editing.taiKhoan ? "Đã cập nhật người dùng" : "Đã thêm người dùng");
            setEditing(null);
            loadData();
          }}
        />
      )}

      {/* Xác nhận xóa */}
      {deleting && (
        <ConfirmDialog
          title="Xóa người dùng"
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}

export default UsersPage;
