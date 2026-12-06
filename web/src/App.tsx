import { RouterProvider } from "react-router";
import { publicRoutes } from "./routes/routes";
import { ConfigProvider, type ThemeConfig } from "antd";
import { Suspense } from "react";
import "./lib/i18n";
import AppLoading from "./pages/AppLoading";

const PRIMARY = "#165A50";

const globalTheme: ThemeConfig = {
  token: {
    colorPrimary: PRIMARY,
    borderRadius: 8,
    controlHeight: 40,
    fontSize: 14,
  },
  components: {
    Modal: {
      // Đặt màu nền overlay mờ nhẹ để thấy rõ hiệu ứng blur
      colorBgMask: "rgba(0, 0, 0, 0.45)",
      colorBgBlur: "rgba(255, 255, 255, 0.5)",
    },
    Table: {
      headerBg: "#fbfbfb", // Màu nền header
      headerSplitColor: "#334155", // Màu đường kẻ phân cách các cột
      headerBorderRadius: 0, // Bo góc header
      fontWeightStrong: 500,
      cellPaddingBlock: 8, // Padding trên - dưới (mặc định: 16px)
      cellPaddingInline: 16, // Padding trái - phải (mặc định: 16px)
      cellPaddingBlockMD: 6, // Cho size="middle"
      cellPaddingInlineMD: 8,
      cellPaddingBlockSM: 4, // Cho size="small"
      cellPaddingInlineSM: 6,
    },
    Checkbox: {
      borderRadiusSM: 4,
    },
    Select: {
      // --- 1. Kích thước & Viền của ô Input Select ---
      borderRadius: 6, // Độ bo góc
      colorBorder: "#e5e7eb", // Màu viền bình thường
      colorPrimaryHover: PRIMARY, // Màu viền khi hover
      colorPrimary: PRIMARY, // Màu viền/focus khi mở dropdown

      // --- 2. Màu sắc nền & Chữ ---
      // colorBgContainer: "#ffffff", // Nền ô input
      // colorText: "#1f2937", // Màu chữ khi đã chọn
      // colorTextPlaceholder: "#9ca3af", // Màu placeholder
      // colorIcon: "#9ca3af", // Màu mũi tên dropdown

      // // --- 3. Tùy chỉnh Popup Dropdown menu ---
      // colorBgElevated: "#ffffff", // Màu nền danh sách popup sổ xuống
      // controlItemBgHover: "#fef3c7", // Màu nền option khi hover chuột
      // controlItemBgActive: "#fde68a", // Màu nền option đang được chọn
      // optionSelectedColor: "#d97706", // Màu chữ của option đang được chọn
      paddingXXS: 4, // Khoảng cách đệm giữa các option
    },
    Input: {
      controlHeight: 40,
      borderRadius: 4,
      paddingInline: 14,
    },
    Form: {
      labelColor: "#334155",
      labelFontSize: 14,
      labelHeight: 32,
      labelColonMarginInlineStart: 4, // Khoảng cách trước dấu hai chấm ':'
      labelColonMarginInlineEnd: 8, // Khoảng cách sau dấu hai chấm ':'
      labelRequiredMarkColor: "#ef4444", // Màu của dấu sao (*) bắt buộc nhập
      itemMarginBottom: 12,
    },
    Pagination: {
      itemSize: 28, // Kích thước các ô số trang (rộng x cao)
      itemSizeSM: 20, // Kích thước khi dùng size="small"
      borderRadius: 6, // Bo góc của các ô phân trang
      controlHeight: 28, // Chiều cao ô select số item/trang
    },
  },
};

export default function App() {
  return (
    <Suspense
      fallback={<AppLoading dotCount={5} className="h-screen w-screen " />}
    >
      <ConfigProvider
        theme={globalTheme}
        form={{
          validateMessages: {
            required: "Vui lòng nhập ${label}",
          },
        }}
      >
        <RouterProvider router={publicRoutes} />
      </ConfigProvider>
    </Suspense>
  );
}
