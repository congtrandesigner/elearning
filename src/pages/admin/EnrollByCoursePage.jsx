// S08 · Ghi danh theo khóa học: chọn 1 khóa học rồi duyệt / ghi danh / hủy học viên.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCourses } from "../../services/courseApi";
import {
  getPendingStudents,
  getEnrolledStudents,
  getNotEnrolledStudents,
  approveEnroll,
  cancelEnroll,
} from "../../services/enrollAdminApi";
import { useToast } from "../../components/Toast";

function EnrollByCoursePage() {
  const toast = useToast();
  const [courses, setCourses] = useState([]);
  const [maKhoaHoc, setMaKhoaHoc] = useState("");
  const [tab, setTab] = useState("cho"); // cho | duyet | chua
  const [lists, setLists] = useState({ cho: [], duyet: [], chua: [] });
  const [loading, setLoading] = useState(false);

  // Tải danh sách khóa học cho ô chọn
  useEffect(() => {
    getCourses("").then((res) => setCourses(res.data)).catch(() => {});
  }, []);

  // Tải 3 danh sách khi chọn khóa học
  function loadLists(ma) {
    if (!ma) return;
    setLoading(true);
    Promise.all([
      getPendingStudents(ma),
      getEnrolledStudents(ma),
      getNotEnrolledStudents(ma),
    ])
      .then(([cho, duyet, chua]) =>
        setLists({ cho: cho.data, duyet: duyet.data, chua: chua.data })
      )
      .catch(() => setLists({ cho: [], duyet: [], chua: [] }))
      .finally(() => setLoading(false));
  }

  function handlePick(e) {
    const ma = e.target.value;
    setMaKhoaHoc(ma);
    loadLists(ma);
  }

  // Duyệt hoặc ghi danh 1 học viên
  function approve(taiKhoan) {
    approveEnroll(maKhoaHoc, taiKhoan).then(() => {
      toast("Đã ghi danh học viên");
      loadLists(maKhoaHoc);
    });
  }
  // Hủy / từ chối
  function cancel(taiKhoan) {
    cancelEnroll(maKhoaHoc, taiKhoan).then(() => {
      toast("Đã cập nhật danh sách");
      loadLists(maKhoaHoc);
    });
  }

  // Dòng học viên + nút thao tác theo tab
  function renderList(items, actions) {
    if (items.length === 0) return <p className="state-msg">Không có học viên.</p>;
    return (
      <div className="enroll-list">
        {items.map((u) => (
          <div className="enroll-row" key={u.taiKhoan}>
            <span>{u.hoTen} ({u.taiKhoan})</span>
            <span className="enroll-row__actions">{actions(u)}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="admin-page">
      {/* Chuyển giữa S08 và S09 */}
      <div className="segmented">
        <span className="segmented__item is-active">Theo khóa học</span>
        <Link to="/admin/ghi-danh/hoc-vien" className="segmented__item">Theo học viên</Link>
      </div>

      <h1>Ghi danh theo khóa học</h1>

      <label className="picker">
        Chọn khóa học
        <select value={maKhoaHoc} onChange={handlePick}>
          <option value="">-- Chọn khóa học --</option>
          {courses.map((c) => (
            <option key={c.maKhoaHoc} value={c.maKhoaHoc}>{c.tenKhoaHoc}</option>
          ))}
        </select>
      </label>

      {!maKhoaHoc && <p className="state-msg">Hãy chọn một khóa học để xem danh sách.</p>}

      {maKhoaHoc && (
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
                renderList(lists.cho, (u) => (
                  <>
                    <button className="btn-primary" onClick={() => approve(u.taiKhoan)}>Duyệt</button>
                    <button className="btn-text" onClick={() => cancel(u.taiKhoan)}>Từ chối</button>
                  </>
                ))}
              {tab === "duyet" &&
                renderList(lists.duyet, (u) => (
                  <button className="btn-text" onClick={() => cancel(u.taiKhoan)}>Hủy ghi danh</button>
                ))}
              {tab === "chua" &&
                renderList(lists.chua, (u) => (
                  <button className="btn-primary" onClick={() => approve(u.taiKhoan)}>Ghi danh</button>
                ))}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default EnrollByCoursePage;
