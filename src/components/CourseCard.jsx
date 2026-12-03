// Thẻ hiển thị 1 khóa học trong danh sách / trang chủ.
import { Link } from "react-router-dom";
import { useState } from "react";

function CourseCard({ course }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link to={`/khoa-hoc/${course.maKhoaHoc}`} className="course-card">
      <div className="course-card__image">
        {imgError || !course.hinhAnh ? (
          // Ảnh lỗi hoặc không có -> hiện ô dự phòng với icon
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

      <div className="course-card__body">
        <h3 className="course-card__title">{course.tenKhoaHoc}</h3>
        <div className="course-card__meta">
          <span className="icon">group</span>
          <span>{course.luotXem ?? 0} lượt xem</span>
        </div>
      </div>
    </Link>
  );
}

export default CourseCard;
