// S11 · Danh sách khóa học. Dùng chung cho 2 trường hợp:
//  - /danh-muc/:maDanhMuc  -> lọc theo danh mục
//  - /tim-kiem?q=...        -> kết quả tìm kiếm
import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { getCourses, getCoursesByCategory } from "../services/courseApi";
import CourseCard from "../components/CourseCard";

const PAGE_SIZE = 12; // số khóa học mỗi trang

function CourseListPage() {
  const { maDanhMuc } = useParams();
  const [searchParams] = useSearchParams();
  const keyword = (searchParams.get("q") || "").trim();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);

  function loadData() {
    setLoading(true);
    setError(false);
    // Chọn API theo trường hợp
    const request = maDanhMuc
      ? getCoursesByCategory(maDanhMuc)
      : getCourses(keyword);

    request
      .then((res) => {
        // Bỏ các khóa rác thiếu mã (dữ liệu dùng chung có nhiều khóa lỗi)
        setCourses(res.data.filter((c) => c.maKhoaHoc));
        setPage(1);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  // Tải lại mỗi khi đổi danh mục hoặc từ khóa
  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maDanhMuc, keyword]);

  // Tiêu đề trang
  const title = maDanhMuc
    ? "Khóa học theo danh mục"
    : `Kết quả tìm kiếm cho "${keyword}"`;

  // Cắt dữ liệu theo trang hiện tại
  const totalPages = Math.ceil(courses.length / PAGE_SIZE);
  const pageCourses = courses.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="course-list">
      <h1>{title}</h1>

      {loading && <p className="state-msg">Đang tải...</p>}

      {error && (
        <div className="state-msg">
          <p>Không tải được dữ liệu. Vui lòng thử lại.</p>
          <button type="button" className="btn-primary" onClick={loadData}>
            Thử lại
          </button>
        </div>
      )}

      {/* Không có kết quả */}
      {!loading && !error && courses.length === 0 && (
        <div className="state-msg">
          <p>Không tìm thấy khóa học phù hợp.</p>
          <Link to="/tim-kiem?q=" className="btn-primary">
            Xem tất cả khóa học
          </Link>
        </div>
      )}

      {/* Có kết quả */}
      {!loading && !error && courses.length > 0 && (
        <>
          <div className="course-grid">
            {pageCourses.map((course) => (
              <CourseCard key={course.maKhoaHoc} course={course} />
            ))}
          </div>

          {/* Phân trang (nếu nhiều hơn 1 trang) */}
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
        </>
      )}
    </div>
  );
}

export default CourseListPage;
