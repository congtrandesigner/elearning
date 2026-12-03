// S14 · Thông tin cá nhân + Khóa học của tôi (2 tab).
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getMyInfo } from "../services/userApi";
import { cancelCourse } from "../services/enrollApi";
import EditProfileDialog from "../components/EditProfileDialog";
import { useToast } from "../components/Toast";

function ProfilePage() {
  const navigate = useNavigate();
  const toast = useToast();

  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [tab, setTab] = useState("courses"); // "info" | "courses"
  const [showEdit, setShowEdit] = useState(false);

  // Chưa đăng nhập thì chuyển sang trang đăng nhập
  const userJson = localStorage.getItem("user");
  useEffect(() => {
    if (!userJson) {
      navigate("/dang-nhap");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function loadData() {
    setLoading(true);
    setError(false);
    getMyInfo()
      .then((res) => setInfo(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    if (userJson) loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Hủy đăng ký 1 khóa học rồi tải lại
  function handleCancel(maKhoaHoc) {
    cancelCourse(maKhoaHoc, info.taiKhoan)
      .then(() => {
        toast("Đã hủy đăng ký khóa học");
        loadData();
      })
      .catch(() => toast("Hủy đăng ký thất bại", "error"));
  }

  if (loading) return <p className="state-msg">Đang tải...</p>;
  if (error)
    return (
      <div className="state-msg">
        <p>Không tải được thông tin.</p>
        <button type="button" className="btn-primary" onClick={loadData}>
          Thử lại
        </button>
      </div>
    );
  if (!info) return null;

  const myCourses = info.chiTietKhoaHocGhiDanh || [];

  return (
    <div className="profile">
      <h1>Thông tin cá nhân</h1>

      {/* Tab */}
      <div className="tabs">
        <button
          className={"tabs__item" + (tab === "info" ? " is-active" : "")}
          onClick={() => setTab("info")}
        >
          Thông tin
        </button>
        <button
          className={"tabs__item" + (tab === "courses" ? " is-active" : "")}
          onClick={() => setTab("courses")}
        >
          Khóa học của tôi ({myCourses.length})
        </button>
      </div>

      {/* Tab Thông tin */}
      {tab === "info" && (
        <div className="profile__info">
          <p><strong>Tài khoản:</strong> {info.taiKhoan}</p>
          <p><strong>Họ tên:</strong> {info.hoTen}</p>
          <p><strong>Email:</strong> {info.email}</p>
          <p><strong>Số điện thoại:</strong> {info.soDT}</p>
          <button type="button" className="btn-primary" onClick={() => setShowEdit(true)}>
            <span className="icon">edit</span> Sửa thông tin
          </button>
        </div>
      )}

      {/* Tab Khóa học của tôi */}
      {tab === "courses" && (
        <div className="profile__courses">
          {myCourses.length === 0 ? (
            <div className="state-msg">
              <p>Bạn chưa ghi danh khóa học nào.</p>
              <Link to="/" className="btn-primary">Khám phá khóa học</Link>
            </div>
          ) : (
            myCourses.map((c) => (
              <div className="my-course" key={c.maKhoaHoc}>
                <span className="my-course__name">
                  <Link to={`/khoa-hoc/${c.maKhoaHoc}`}>{c.tenKhoaHoc}</Link>
                </span>
                <button
                  type="button"
                  className="btn-text"
                  onClick={() => handleCancel(c.maKhoaHoc)}
                >
                  Hủy đăng ký
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* Hộp thoại sửa thông tin */}
      {showEdit && (
        <EditProfileDialog
          user={info}
          onClose={() => setShowEdit(false)}
          onSaved={(updated) => {
            setInfo({ ...info, ...updated });
            setShowEdit(false);
            toast("Đã cập nhật thông tin");
          }}
        />
      )}
    </div>
  );
}

export default ProfilePage;
