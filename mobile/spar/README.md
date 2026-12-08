# Spar Mobile

Ứng dụng quản lý Spar cho iOS, Android và web, xây dựng bằng Expo SDK 58, React Native 0.88, TypeScript và Expo Router.

## Yêu cầu

- Node.js 22.11 trở lên
- pnpm
- Android Studio/Android SDK để chạy Android local; Xcode và CocoaPods để chạy iOS local

## Cài dependency

Các package Expo/native phải được căn phiên bản bằng Expo CLI. Chạy tại `mobile/spar`:

```bash
npx expo install expo-secure-store expo-localization
npx expo install jest-expo jest @types/jest --dev
npx expo install eslint eslint-config-expo --dev
```

Các package dùng chung trong app:

```bash
pnpm add nativewind@4 @reduxjs/toolkit react-redux @tanstack/react-query axios zod react-hook-form @hookform/resolvers i18next react-i18next
pnpm add -D tailwindcss@3.4.17 babel-preset-expo @testing-library/react-native prettier prettier-plugin-tailwindcss@0.5.11 globals
```

NativeWind v4 là stable và dùng Tailwind CSS 3; không dùng v5 vì hiện đang ở trạng thái pre-release/RC. Reanimated, Worklets, Safe Area Context, Expo Router và các module Expo khác đã có trong manifest. Sau khi cài, chạy `pnpm install` để đồng bộ lockfile.

## Cấu hình môi trường

Tạo `.env.local` từ `.env.example`:

```env
EXPO_PUBLIC_API_URL=http://localhost:8080/api/v1/merchant
```

Đổi `localhost` thành địa chỉ máy chạy API phù hợp khi dùng thiết bị thật hoặc Android emulator. Chỉ đưa biến có thể công khai vào `EXPO_PUBLIC_*`; không lưu secret trong ứng dụng mobile.

## Chạy và kiểm tra

```bash
pnpm start
pnpm android
pnpm ios
pnpm web
pnpm lint
pnpm typecheck
pnpm test
pnpm format:check
```

Lần đầu chạy `pnpm start` sẽ tạo typed route definitions trong `.expo`; chạy typecheck sau lần khởi động đầu tiên để Expo Router cập nhật danh sách route.

## Cấu trúc

```text
src/
  app/          Expo Router layouts và route files, không chứa nghiệp vụ
  components/   UI primitives dùng chung
  features/     screens và cấu hình theo miền nghiệp vụ
  i18n/         locale và tài nguyên vi/en
  lib/          API client, query client và tiện ích nền tảng
  providers/    Redux, TanStack Query, i18next
  store/        Redux Toolkit cho client state
```

Màn hình hiện tại là app shell và skeleton navigation cho auth, cửa hàng, dashboard, món ăn, danh mục món, nguyên liệu, vật tư, nhà cung cấp, đơn vị, bàn và hồ sơ. Chúng chưa xác thực, gọi API hay thao tác CRUD; dữ liệu mẫu không được giả lập.

Đường dẫn API hiện dùng `/api/v1/merchant`, tương tự web. Một số API route/repository/service/entity vẫn chưa được triển khai; hoàn thành backend tương ứng trước khi tích hợp nghiệp vụ mobile.

Icon ứng dụng iOS/Android và adaptive icon vẫn là tài nguyên Expo starter; cần thay bằng bộ icon Spar chính thức trước khi phát hành.
