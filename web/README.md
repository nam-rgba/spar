# Starer UI Admin

Giao diện quản lý cửa hàng: đăng nhập, chọn cửa hàng, rồi quản lý món ăn, danh mục, nguyên liệu, vật tư, nhà cung cấp, đơn vị và bàn.

Ứng dụng là SPA React, gọi API backend qua Axios. Phiên đăng nhập và cửa hàng đang chọn được giữ bằng Redux Persist.

## Công nghệ

- React 19, TypeScript, Vite
- React Router 7
- Ant Design 5, Tailwind CSS 4, Sass
- Redux Toolkit + redux-persist
- TanStack Query
- Axios, Zod
- i18next (tiếng Việt mặc định, có tiếng Anh)

## Yêu cầu

- Node.js 20 trở lên
- npm
- Backend đang chạy và cho phép CORS từ origin của frontend

## Cài đặt

```bash
npm install
cp .env.example .env
```

Chỉnh `VITE_API_URL` trong `.env` trỏ tới API, rồi chạy:

```bash
npm run dev
```

Dev server mở tại [http://localhost:3000](http://localhost:3000).

## Biến môi trường

| Biến | Mô tả |
| --- | --- |
| `VITE_API_URL` | Base URL của API (ví dụ `http://localhost:8080`) |
| `VITE_EVIRONMENT` | Môi trường. Không khai báo thì mặc định `development` |

Mỗi request có token sẽ gửi thêm header:

- `access-token`
- `x-user-id`
- `x-store-id` (cửa hàng đang chọn trên sidebar)

## Scripts

| Lệnh | Việc làm |
| --- | --- |
| `npm run dev` | Chạy dev server, cổng 3000 |
| `npm run build` | Kiểm tra TypeScript rồi build vào thư mục `../dist` |
| `npm run preview` | Xem bản build |
| `npm run tsc` | Chỉ kiểm tra kiểu, không emit file |
| `npm run lint` | Chạy ESLint |

Alias `@` trỏ tới `src`.

## Route

| Đường dẫn | Màn hình |
| --- | --- |
| `/` | Landing |
| `/login`, `/register` | Đăng nhập, đăng ký |
| `/email-sent`, `/verify-email` | Xác minh email |
| `/auth/google/callback` | Callback đăng nhập Google |
| `/app/dashboard` | Tổng quan cửa hàng |
| `/app/dish/listing`, `/app/dish/create` | Danh sách và tạo món |
| `/app/dish-categories` | Danh mục món |
| `/app/ingredient` | Nguyên liệu |
| `/app/material` | Vật tư |
| `/app/provider` | Nhà cung cấp |
| `/app/config/unit` | Đơn vị tính |
| `/app/config/table` | Bàn |
| `/app/profile` | Hồ sơ |

Các route dưới `/app` cần đã đăng nhập. Không có token thì chuyển về `/login`.

## Cấu trúc `src`

```
src/
  api/            # Gọi API theo từng resource
  components/     # Layout, form, bảng, selector dùng chung
  hooks/data/     # React Query theo resource
  hooks/logic/    # Hook UI và logic cục bộ
  pages/          # Màn hình theo feature
  provider/       # Auth, alert
  routes/         # Router, route admin, tiêu đề trang
  schema/         # Zod
  store/          # Redux: auth, cửa hàng đang chọn
  types/          # DTO
public/locales/   # Bản dịch vi / en
```

Một màn CRUD thường gồm page (bảng + lọc), modal, file API, hook trong `hooks/data`, và type trong `types`.

## Đa ngôn ngữ

Ngôn ngữ mặc định là `vi`. File dịch nằm ở `public/locales/{vi,en}/`. Đổi ngôn ngữ trên header; i18next tải namespace theo đường dẫn `/locales/{{lng}}/{{ns}}.json`.
