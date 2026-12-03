// S17 · Không tìm thấy trang (404).
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="state-msg" style={{ padding: 60, alignItems: "center", textAlign: "center" }}>
      <h1>404</h1>
      <p>Trang bạn tìm không tồn tại.</p>
      <Link to="/" className="btn-primary">Về trang chủ</Link>
    </div>
  );
}

export default NotFoundPage;
