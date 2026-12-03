// Hệ thống thông báo nhỏ (toast) dùng chung qua Context.
// Cách dùng: const toast = useToast(); toast("Đã lưu"); hoặc toast("Lỗi", "error");
import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  // Hiện 1 thông báo, tự ẩn sau 3 giây
  const showToast = useCallback((text, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list, { id, text, type }]);
    setTimeout(() => {
      setToasts((list) => list.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={"toast toast--" + t.type}>
            <span className="icon">
              {t.type === "error" ? "error" : t.type === "warning" ? "warning" : "check_circle"}
            </span>
            {t.text}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// Hook tiện dùng trong component
export function useToast() {
  return useContext(ToastContext);
}
