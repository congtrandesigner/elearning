// S09 · Ghi danh theo học viên: chọn 1 học viên rồi quản lý các khóa học của họ.
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getUsers } from "../../services/userAdminApi";
import {
  getPendingCourses,
  getApprovedCourses,
  getNotEnrolledCourses,
  approveEnroll,
  cancelEnroll,
} from "../../services/enrollAdminApi";
import { useToast } from "../../components/Toast";

function EnrollByUserPage() {
  const toast = useToast();
  const [searchParams] = useSearchParams();
  const [users, setUsers] = useState([]);
  const [taiKhoan, setTaiKhoan] = useState(searchParams.get("taiKhoan") || "");
  const [tab, setTab] = useState("cho");
  const [lists, setLists] = useState({ cho: [], duyet: [], chua: [] });
  const [loading, setLoading] = useState(false);

  // Tải danh sách học viên cho ô chọn; nếu có sẵn taiKhoan (từ S03) thì tải luôn
  useEffect(() => {
    getUsers("").then((res) => {
      const hv = res.data.filter((u) => u.maLoaiNguoiDung === "HV");
      setUsers(hv);
    });
    if (taiKhoan) loadLists(taiKhoan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function loadLists(tk) {
    if (!tk) return;
    setLoading(true);
    Promise.all([
      getPendingCourses(tk),
      getApprovedCourses(tk),
      getNotEnrolledCourses(tk),
    ])
      .then(([cho, duyet, chua]) =>
        setLists({ cho: cho.data, duyet: duyet.data, chua: chua.data })
      )
      .catch(() => setLists({ cho: [], duyet: [], chua: [] }))
      .finally(() => setLoading(false));
  }

  function handlePick(e) {
    const tk = e.target.value;
    setTaiKhoan(tk);
    loadLists(tk);
  }

  function approve(maKhoaHoc) {
    approveEnroll(maKhoaHoc, taiKhoan).then(() => {
      toast("Đã ghi danh khóa học");
      loadLists(taiKhoan);
    });
  }
  function cancel(maKhoaHoc) {
    cancelEnroll(maKhoaHoc, taiKhoan).then(() => {
      toast("Đã cập nhật danh sách");
      loadLists(taiKhoan);
    });
  }

  function renderList(items, actions) {
    if (items.length === 0) return <p className="state-msg">Không có khóa học.</p>;
    return (
      <div className="enroll-list">
        {items.map((c) => (
          <div className="enroll-row" key={c.maKhoaHoc}>
            <span>{c.tenKhoaHoc}</span>
            <span className="enroll-row__actions">{actions(c)}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="segmented">
        <Link to="/admin/ghi-danh/khoa-hoc" className="segmented__item">Theo khóa học</Link>
        <span className="segmented__item is-active">Theo học viên</span>
      </div>

      <h1>Ghi danh theo học viên</h1>

      <label className="picker">
        Chọn học viên
        <select value={taiKhoan} onChange={handlePick}>
          <option value="">-- Chọn học viên --</option>
          {users.map((u) => (
            <option key={u.taiKhoan} value={u.taiKhoan}>
              {u.hoTen} ({u.taiKhoan})
            </option>
          ))}
        </select>
      </label>

      {!taiKhoan && <p className="state-msg">Hãy chọn một học viên để xem danh sách.</p>}

      {taiKhoan && (
        <>
          <div className="tabs">
            <button className={"tabs__item" + (tab === "cho" ? " is-active" : "")} onClick={() => setTab("cho")}>
              Chờ duyệt ({lists.cho.length})
            </button>
            <button className={"tabs__item" + (tab === "duyet" ? " is-active" : "")} onClick={() => setTab("duyet")}>
              Đã ghi danh ({lists.duyet.length})
            </button>
            <button className={"tabs__item" + (tab === "chua" ? " is-active" : "")} onClick={() => setTab("chua")}>
              Chưa ghi danh ({lists.chua.length})
            </button>
          </div>

          {loading ? (
            <p className="state-msg">Đang tải...</p>
          ) : (
            <>
              {tab === "cho" &&
                renderList(lists.cho, (c) => (
                  <>
                    <button className="btn-primary" onClick={() => approve(c.maKhoaHoc)}>Duyệt</button>
                    <button className="btn-text" onClick={() => cancel(c.maKhoaHoc)}>Từ chối</button>
                  </>
                ))}
              {tab === "duyet" &&
                renderList(lists.duyet, (c) => (
                  <button className="btn-text" onClick={() => cancel(c.maKhoaHoc)}>Hủy ghi danh</button>
                ))}
              {tab === "chua" &&
                renderList(lists.chua, (c) => (
                  <button className="btn-primary" onClick={() => approve(c.maKhoaHoc)}>Ghi danh</button>
                ))}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default EnrollByUserPage;
