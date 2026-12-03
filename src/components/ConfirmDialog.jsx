// S05 · Hộp thoại xác nhận cho các thao tác xóa/hủy.
import { useState } from "react";
import Dialog from "./Dialog";

function ConfirmDialog({ title, onConfirm, onClose }) {
  const [loading, setLoading] = useState(false);

  function handleConfirm() {
    setLoading(true);
    // onConfirm trả về Promise; xong thì đóng
    Promise.resolve(onConfirm())
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  return (
    <Dialog title={title} onClose={onClose}>
      <p>Thao tác này không thể hoàn tác.</p>
      <div className="form__actions">
        <button type="button" className="btn-text" onClick={onClose}>
          Hủy
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={handleConfirm}
          disabled={loading}
        >
          {loading ? "Đang xử lý..." : "Xác nhận"}
        </button>
      </div>
    </Dialog>
  );
}

export default ConfirmDialog;
