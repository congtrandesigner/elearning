// Cấu hình axios dùng chung cho mọi lời gọi API.
// Mọi request đều tự gắn header TokenCybersoft.
// Nếu đã đăng nhập thì gắn thêm Authorization: Bearer <accessToken>.
import axios from "axios";

// Bật chế độ dữ liệu demo khi CHƯA có token trong .env.
// Có token hợp lệ -> USE_MOCK = false -> dùng API thật.
export const USE_MOCK = !import.meta.env.VITE_TOKEN_CYBERSOFT;

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    TokenCybersoft: import.meta.env.VITE_TOKEN_CYBERSOFT || "",
  },
});

// Trước mỗi request: nếu có user đã lưu trong localStorage thì gắn token đăng nhập
axiosClient.interceptors.request.use((config) => {
  const userJson = localStorage.getItem("user");
  if (userJson) {
    const user = JSON.parse(userJson);
    if (user?.accessToken) {
      config.headers.Authorization = "Bearer " + user.accessToken;
    }
  }
  return config;
});

// Nếu server trả 401 (hết hạn đăng nhập) thì xóa phiên và đưa về trang đăng nhập
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("user");
      // chuyển về trang đăng nhập (xử lý đơn giản)
      if (window.location.pathname.startsWith("/admin")) {
        window.location.href = "/dang-nhap";
      }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
