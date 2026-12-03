# E-learning CyberSoft

Đồ án cuối khóa — website học trực tuyến gồm 2 phần:

- **Học viên (người dùng):** xem danh mục, tìm kiếm, xem chi tiết, đăng ký/ghi danh khóa học, quản lý thông tin cá nhân.
- **Quản trị (Giáo vụ - GV):** quản lý người dùng, quản lý khóa học, ghi danh theo khóa học / theo học viên.

## Công nghệ

- React (Vite)
- Sass (SCSS) cho giao diện
- React Router cho điều hướng
- Axios gọi API
- Git quản lý mã nguồn

## Cách chạy

```bash
npm install
cp .env.example .env   # rồi điền token nếu đã có
npm run dev
```

## Cấu hình API (.env)

```
VITE_API_BASE_URL=https://elearningnew.cybersoft.edu.vn
VITE_TOKEN_CYBERSOFT=      # chỉ điền khi có token hợp lệ, chưa có thì để trống
```

Mọi request đều gắn header `TokenCybersoft`. Request cần đăng nhập thì gắn thêm `Authorization: Bearer <accessToken>`.

## Chế độ demo (chạy khi chưa có token)

Khi `.env` chưa điền `VITE_TOKEN_CYBERSOFT`, app tự chạy ở **chế độ demo**: dùng dữ liệu mẫu trong `src/mock/data.js` thay cho API thật. Nhờ đó xem được giao diện mà không cần token.

- Đăng nhập thử: gõ tài khoản **`gv`** (bất kỳ mật khẩu) để vào vai Giáo vụ (trang quản trị); gõ tài khoản khác để vào vai Học viên.
- Khi có token hợp lệ, điền vào `.env` → app **tự chuyển sang API thật**, không cần sửa code.

## Cấu trúc thư mục

```
src/
  components/   các khung layout dùng chung (StudentLayout, AdminLayout)
  pages/        các trang (HomePage, CourseListPage, ...); admin/ chứa trang quản trị
  services/     axiosClient.js - cấu hình gọi API
  styles/       style.scss (style chung) + _tokens.scss (biến màu/chữ/khoảng cách)
```

> `_tokens.scss` sinh ra từ design tokens (xem `09-handoff/tokens/`). Dùng biến `--component-*` / `--semantic-*` trong SCSS, không dùng trực tiếp `--primitive-*`.
