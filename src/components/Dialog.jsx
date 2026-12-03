// Hộp thoại (modal) dùng chung. Đóng khi bấm nền mờ, nút X hoặc phím Esc.
import { useEffect } from "react";

function Dialog({ title, onClose, children }) {
  // Nhấn Esc để đóng
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="dialog-overlay" onClick={onClose}>
      {/* Chặn click lan ra nền để không đóng khi bấm trong hộp thoại */}
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <div className="dialog__header">
          <h2>{title}</h2>
          <button type="button" className="dialog__close" onClick={onClose}>
            <span className="icon">close</span>
          </button>
        </div>
        <div className="dialog__body">{children}</div>
      </div>
    </div>
  );
}

export default Dialog;
