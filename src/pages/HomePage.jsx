// S10 · Trang chủ: hero + danh mục + lưới khóa học nổi bật.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories, getCourses } from "../services/courseApi";
import CourseCard from "../components/CourseCard";
import hero from "../assets/hero.png";

function HomePage() {
  const [categories, setCategories] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Tải dữ liệu trang chủ
  function loadData() {
    setLoading(true);
    setError(false);
    // Gọi song song: danh mục + danh sách khóa học
    Promise.all([getCategories(), getCourses()])
      .then(([catRes, courseRes]) => {
        setCategories(catRes.data);
        // Bỏ các khóa rác thiếu mã (dữ liệu dùng chung có nhiều khóa lỗi)
        const valid = courseRes.data.filter((c) => c.maKhoaHoc);
        setCourses(valid.slice(0, 8)); // trang chủ chỉ hiện 8 khóa
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="home">
      {/* Hero - nền tràn full chiều ngang, nội dung căn giữa theo khung */}
      <section className="home__hero">
        <div className="home__hero-inner">
          <div className="home__hero-text">
            <h1>
              Học lập trình cùng
              <br />
              <span className="home__hero-brand">CyberSoft</span>
            </h1>
            <p>Khóa học thực chiến từ cơ bản đến nâng cao, đăng ký và học ngay.</p>
            <Link to="/tim-kiem?q=" className="btn-primary">
              Khám phá khóa học <span className="icon">arrow_forward</span>
            </Link>
          </div>
          <img className="home__hero-img" src={hero} alt="" />
        </div>
      </section>

      {/* Danh mục khóa học */}
      {categories.length > 0 && (
        <section className="home__section">
          <h2>Danh mục</h2>
          <div className="chip-list">
            {categories.map((cat) => (
              <Link
                key={cat.maDanhMuc}
                to={`/danh-muc/${cat.maDanhMuc}`}
                className="chip"
              >
                {cat.tenDanhMuc}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Lưới khóa học */}
      <section className="home__section">
        <h2>Khóa học nổi bật</h2>

        {loading && <p className="state-msg">Đang tải khóa học...</p>}

        {error && (
          <div className="state-msg">
            <p>Không tải được dữ liệu. Vui lòng thử lại.</p>
            <button type="button" className="btn-primary" onClick={loadData}>
              Thử lại
            </button>
          </div>
        )}

        {!loading && !error && courses.length === 0 && (
          <p className="state-msg">Chưa có khóa học.</p>
        )}

        {!loading && !error && courses.length > 0 && (
          <div className="course-grid">
            {courses.map((course) => (
              <CourseCard key={course.maKhoaHoc} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
