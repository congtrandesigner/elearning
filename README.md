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

Mặc định chạy ở `http://localhost:5173`.

## 🔑 Tài khoản đăng nhập (dành cho người chấm)

Khu **Quản trị** (`/admin/...`) chỉ cho tài khoản **Giáo vụ (GV)** vào; học viên (HV) sẽ báo **403 - không có quyền** (đúng theo đặc tả mục 11–12). Có 2 cách đăng nhập để chấm:

**Cách 1 — Chấm nhanh giao diện, KHÔNG cần token (chế độ demo):**
1. Để trống `VITE_TOKEN_CYBERSOFT` trong `.env` (mặc định đã trống) → app tự chạy dữ liệu mẫu.
2. Vào `/dang-nhap`, đăng nhập:
   - Tài khoản **`gv`** + mật khẩu bất kỳ → vào vai **Giáo vụ** (xem được toàn bộ trang quản trị).
   - Tài khoản khác (vd `hv`) + mật khẩu bất kỳ → vào vai **Học viên**.

**Cách 2 — Chấm với DỮ LIỆU THẬT (API CyberSoft):**
1. Điền token lớp vào `.env`: `VITE_TOKEN_CYBERSOFT=<token CyberSoft của lớp>` rồi chạy lại `npm run dev`.
2. Vào `/dang-nhap`, đăng nhập bằng **tài khoản Giáo vụ (GV) thật** do CyberSoft cấp để vào khu quản trị.

> Lưu ý: file `.env` (chứa token) **không được đẩy lên Git** theo quy định đề bài (không hardcode token/tài khoản trong source). Khi chấm dữ liệu thật, người chấm tự điền token lớp của mình vào `.env`.

## Cấu hình API (.env)

```
VITE_API_BASE_URL=https://elearningnew.cybersoft.edu.vn
VITE_TOKEN_CYBERSOFT=      # chỉ điền khi có token hợp lệ, chưa có thì để trống
```

Mọi request đều gắn header `TokenCybersoft`. Request cần đăng nhập thì gắn thêm `Authorization: Bearer <accessToken>`.

## Chế độ demo (chạy khi chưa có token)

Khi `.env` chưa điền `VITE_TOKEN_CYBERSOFT`, app tự chạy ở **chế độ demo**: dùng dữ liệu mẫu trong `src/mock/data.js` thay cho API thật (xem phần đăng nhập ở trên). Khi điền token hợp lệ vào `.env`, app **tự chuyển sang API thật**, không cần sửa code.

## Cấu trúc thư mục

```
src/
  components/   các khung layout dùng chung (StudentLayout, AdminLayout)
  pages/        các trang (HomePage, CourseListPage, ...); admin/ chứa trang quản trị
  services/     axiosClient.js - cấu hình gọi API
  styles/       style.scss (style chung) + _tokens.scss (biến màu/chữ/khoảng cách)
```

> `_tokens.scss` sinh ra từ design tokens (xem `09-handoff/tokens/`). Dùng biến `--component-*` / `--semantic-*` trong SCSS, không dùng trực tiếp `--primitive-*`.
