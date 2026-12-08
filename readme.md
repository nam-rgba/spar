# Spar

Nền tảng quản lý spa. Merchant đăng nhập, chọn cơ sở, rồi quản lý món ăn, danh mục, nguyên liệu, vật tư, nhà cung cấp, đơn vị và bàn.

Repo gồm ba phần:

| Thư mục | Vai trò |
| --- | --- |
| `api` | API merchant (Express, TypeORM, PostgreSQL) |
| `web` | Giao diện quản trị (React, Vite) |
| `mobile` | App React Native, tên hiển thị Spar |

Chi tiết giao diện nằm ở [`web/README.md`](web/README.md).

## Công nghệ

**API**

- Node.js, Express 5, TypeScript
- TypeORM, PostgreSQL
- Zod, JWT, bcrypt
- Cloudinary (upload), Resend (email xác minh), Google OAuth

**Web**

- React 19, TypeScript, Vite
- React Router 7, Ant Design 5, Tailwind CSS 4
- Redux Toolkit + redux-persist, TanStack Query, Axios, i18next

**Mobile**

- Expo SDK 58, React Native 0.88, TypeScript
- Expo Router, NativeWind, Redux Toolkit, TanStack Query, Axios
- i18next (vi/en), Zod, React Hook Form

## Yêu cầu

- Node.js 20 trở lên (mobile cần Node.js 22.11 trở lên)
- pnpm
- PostgreSQL

## Chạy local

### 1. API

```bash
cd api
pnpm install
```

Tạo `api/.env.development` (script `dev` đặt `NODE_ENV=development`, nên file được load là `.env.development`):

```env
PORT=8080
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=
DB_NAME=spar
DB_SYNCHRONIZE=true

RESEND_API_KEY=
RESEND_FROM_EMAIL=
FRONTEND_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

GG_OAUTH_CLIENT_ID=
GG_OAUTH_CLIENT_SECRET=
GG_OAUTH_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
```

`DB_SYNCHRONIZE=true` để TypeORM tự tạo bảng khi dev. Tắt khi chạy production.

```bash
pnpm dev
```

Server lắng nghe `0.0.0.0:8080`. Health check: `GET /api/v1/merchant/health`.

### 2. Web

```bash
cd web
pnpm install
cp .env.example .env
```

`VITE_API_URL` phải trỏ tới prefix merchant, vì các call trong `web/src/api` dùng đường dẫn tương đối (`/auth/login`, `/dishes`, …):

```env
VITE_API_URL=http://localhost:8080/api/v1/merchant
VITE_EVIRONMENT=development
```

```bash
pnpm dev
```

Dev server mở tại [http://localhost:3000](http://localhost:3000). `FRONTEND_URL` của API nên trùng origin này (link xác minh email và redirect Google).

### 3. Mobile

```bash
cd mobile/spar
```

Cài các dependency theo hướng dẫn tại [`mobile/spar/README.md`](mobile/spar/README.md), sau đó:

```bash
pnpm install
pnpm start
```

Android: `pnpm android`. iOS: cài CocoaPods rồi `pnpm ios`. Xem [`mobile/spar/README.md`](mobile/spar/README.md).

## API

Base path: `/api/v1/merchant`.

| Nhóm | Đường dẫn | Ghi chú |
| --- | --- | --- |
| Health | `GET /health` | Không cần đăng nhập |
| Auth | `/auth` | Đăng ký, đăng nhập, xác minh email, hồ sơ |
| Cửa hàng | `/stores` | Cần token |
| Danh mục món | `/dish-categories` | Cần token và `x-store-id` |
| Nguyên liệu, món, đơn vị, bàn, vật tư, nhà cung cấp | `/ingredients`, `/dishes`, `/units`, `/tables`, `/materials`, `/providers` | Cần token và cửa hàng |

Request đã đăng nhập gửi header:

- `access-token`
- `x-user-id`
- `x-store-id` — cửa hàng đang chọn; bắt buộc với mọi route sau middleware tenant

Route công khai chỉ gồm health và auth (trừ `GET /auth/profile`).

## Biến môi trường

**API** (`api/.env` hoặc `api/.env.<NODE_ENV>`)

| Biến | Mô tả |
| --- | --- |
| `PORT` | Cổng server, mặc định `8080` |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Kết nối PostgreSQL |
| `DB_SYNCHRONIZE` | `true` thì TypeORM đồng bộ schema lúc khởi động |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Gửi email xác minh |
| `FRONTEND_URL` | Origin web, dùng cho link email và redirect OAuth |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Upload ảnh |
| `GG_OAUTH_CLIENT_ID`, `GG_OAUTH_CLIENT_SECRET`, `GG_OAUTH_REDIRECT_URI` | Đăng nhập Google |

**Web**

| Biến | Mô tả |
| --- | --- |
| `VITE_API_URL` | Base URL API, gồm `/api/v1/merchant` |
| `VITE_EVIRONMENT` | Môi trường. Không khai báo thì mặc định `development` |

## Scripts

**API**

| Lệnh | Việc làm |
| --- | --- |
| `pnpm dev` | Nodemon + tsx, `NODE_ENV=development` |
| `pnpm start` | Chạy `server.ts` |
| `pnpm start:staging` / `pnpm start:prod` | Chạy bản build trong `dist` |

**Web**

| Lệnh | Việc làm |
| --- | --- |
| `pnpm dev` | Dev server, cổng 3000 |
| `pnpm build` | Kiểm tra TypeScript rồi build vào `../dist` |
| `pnpm preview` | Xem bản build |
| `pnpm lint` | ESLint |

## Cấu trúc

```
api/src
  config/          # env, db, cloudinary, multer
  controllers/     # HTTP cho auth, store, user, upload
  entities/        # TypeORM: user, store, token, otp
  middlewares/     # validate, tenant
  modules/         # module mới (ví dụ dish-category) theo lớp usecase / repo / http
  routes/merchant/ # gắn router vào /api/v1/merchant
  services/        # auth, store, email, file
web/src
  api/             # Axios theo từng resource
  pages/           # Màn hình
  routes/          # Public và /app
  store/           # Redux: auth, cửa hàng đang chọn
mobile/            # React Native
```

Module `dish-category` là mẫu cho code mới: repository, usecase, HTTP service, rồi gắn vào router merchant. Các màn CRUD trên web thường gồm page, modal, file API, hook trong `hooks/data`, và type trong `types`.

## Màn hình web

| Đường dẫn | Màn hình |
| --- | --- |
| `/` | Landing |
| `/login`, `/register` | Đăng nhập, đăng ký |
| `/email-sent`, `/verify-email` | Xác minh email |
| `/auth/google/callback` | Callback Google |
| `/app/dashboard` | Tổng quan |
| `/app/dish/listing`, `/app/dish/create` | Món ăn |
| `/app/dish-categories` | Danh mục món |
| `/app/ingredient` | Nguyên liệu |
| `/app/material` | Vật tư |
| `/app/provider` | Nhà cung cấp |
| `/app/config/unit` | Đơn vị tính |
| `/app/config/table` | Bàn |
| `/app/profile` | Hồ sơ |

Các route dưới `/app` yêu cầu đã đăng nhập. Ngôn ngữ mặc định là tiếng Việt; bản dịch nằm ở `web/public/locales/{vi,en}/`.
