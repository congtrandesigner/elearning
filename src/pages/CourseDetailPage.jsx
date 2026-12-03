// S12 · Chi tiết khóa học + nút đăng ký (ghi danh).
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourseDetail } from "../services/courseApi";
import { registerCourse } from "../services/enrollApi";
import { useToast } from "../components/Toast";

function CourseDetailPage() {
  const { maKhoaHoc } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [imgError, setImgError] = useState(false);

  const [enrolling, setEnrolling] = useState(false);
  const [message, setMessage] = useState(null); // {type, text}

  // Người dùng đang đăng nhập
  const userJson = localStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;

  function loadData() {
    setLoading(true);
    setError(false);
    getCourseDetail(maKhoaHoc)
      .then((res) => setCourse(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maKhoaHoc]);

  // Bấm đăng ký khóa học
  function handleEnroll() {
    // Chưa đăng nhập -> sang trang đăng nhập
    if (!user) {
      navigate("/dang-nhap");
      return;
    }
    setEnrolling(true);
    setMessage(null);
    registerCourse(course.maKhoaHoc, user.taiKhoan)
      .then(() => {
        setMessage({ type: "success", text: "Đã gửi yêu cầu ghi danh. Vui lòng chờ duyệt." });
        toast("Đã gửi yêu cầu ghi danh");
      })
      .catch((err) => {
        const text =
          err.response?.data || "Ghi danh thất bại. Vui lòng thử lại.";
        setMessage({ type: "error", text: String(text) });
        toast(String(text), "error");
      })
      .finally(() => setEnrolling(false));
  }

  if (loading) return <p className="state-msg">Đang tải...</p>;

  if (error)
    return (
      <div className="state-msg">
        <p>Không tải được khóa học.</p>
        <button type="button" className="btn-primary" onClick={loadData}>
          Thử lại
        </button>
      </div>
    );

  if (!course) return null;

  return (
    <div className="course-detail">
      <div className="course-detail__main">
        <div className="course-detail__image">
          {imgError || !course.hinhAnh ? (
            <div className="course-card__image-fallback">
              <span className="icon">image</span>
            </div>
          ) : (
            <img
              src={course.hinhAnh}
              alt={course.tenKhoaHoc}
              onError={() => setImgError(true)}
            />
          )}
        </div>

        <h1>{course.tenKhoaHoc}</h1>

        <div className="course-detail__meta">
          {course.danhMucKhoaHoc?.tenDanhMucKhoaHoc && (
            <span className="chip">{course.danhMucKhoaHoc.tenDanhMucKhoaHoc}</span>
          )}
          <span>
            <span className="icon">group</span> {course.luotXem ?? 0} lượt xem
          </span>
        </div>

        <h2>Mô tả</h2>
        <p className="course-detail__desc">{course.moTa}</p>
      </div>

      {/* Khu vực đăng ký */}
      <aside className="course-detail__enroll">
        <button
          type="button"
          className="btn-primary"
          onClick={handleEnroll}
          disabled={enrolling}
        >
          {enrolling ? "Đang gửi..." : "Đăng ký khóa học"}
        </button>

        {message && (
          <p className={"enroll-message enroll-message--" + message.type}>
            {message.text}
          </p>
        )}
      </aside>
    </div>
  );
}

export default CourseDetailPage;
