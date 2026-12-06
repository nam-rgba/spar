import PageTitle from "./PageTitle";

import type { Route } from "./routes";
import { Dashboard, ProfilePage } from "./lazy";
import { IngredientPage } from "@/pages/ingredient/IngredientPage";
import { MaterialPage } from "@/pages/material/MaterialPage";
import { ProviderPage } from "@/pages/provider/ProviderPage";
import { DishCategoryPage } from "@/pages/dish-category/DishCategoryPage";
import {
  CiAlignBottom,
  CiBowlNoodles,
  CiLemon,
  CiSettings,
  CiGrid41,
  CiUser,
} from "react-icons/ci";
import { DishPage } from "@/pages/dish/DishPage";
import { DishDetailPage } from "@/pages/dish/DishDetailPage";
import { Navigate } from "react-router";
import { UnitPage } from "@/pages/unit/UnitPage";
import { TablePage } from "@/pages/table/TablePage";

export const adminRoutes: Route[] = [
  {
    path: "dashboard",
    name: "dashboard",
    title: "Tổng quan cửa hàng",
    element: <PageTitle title="Cửa hàng" element={<Dashboard />} />,
    icon: <CiAlignBottom size={16} />,
    breadcrumbs: [{ name: "Tổng quan cửa hàng", path: "/dashboard" }],
  },

  {
    path: "dish",
    name: "dish",
    title: "Quản lý món ăn",
    icon: <CiBowlNoodles size={16} />,
    children: [
      {
        index: true,
        element: <Navigate to={"listing"} replace />,
      },
      {
        path: "listing",
        name: "listing",
        title: "Danh sách món ăn",
        element: <PageTitle title="Danh sách món ăn" element={<DishPage />} />,
        breadcrumbs: [{ name: "Danh sách món ăn", path: "/dish/listing" }],
      },
      {
        path: "create",
        name: "create",
        title: "Tạo mới món ăn",
        hidden: true,
        element: (
          <PageTitle title="Tạo mới món ăn" element={<DishDetailPage />} />
        ),
        icon: <CiBowlNoodles size={16} />,
        breadcrumbs: [{ name: "Tạo mới món ăn", path: "/dish/create" }],
      },
    ],
  },
  {
    path: "dish-categories",
    name: "dish-categories",
    title: "Danh mục món ăn",
    element: (
      <PageTitle title="Danh mục món ăn" element={<DishCategoryPage />} />
    ),
    icon: <CiGrid41 size={16} />,
    breadcrumbs: [{ name: "Danh mục món ăn", path: "/dish-categories" }],
  },
  {
    path: "ingredient",
    name: "ingredient",
    title: "Quản lý nguyên liệu",
    element: (
      <PageTitle title="Quản lý nguyên liệu" element={<IngredientPage />} />
    ),
    icon: <CiLemon size={16} />,
    breadcrumbs: [{ name: "Quản lý nguyên liệu", path: "/ingredient" }],
  },
  {
    path: "material",
    name: "material",
    title: "Quản lý vật tư",
    element: <PageTitle title="Quản lý vật tư" element={<MaterialPage />} />,
    icon: <CiGrid41 size={16} />,
    breadcrumbs: [{ name: "Quản lý vật tư", path: "/material" }],
  },
  {
    path: "provider",
    name: "provider",
    title: "Quản lý nhà cung cấp",
    element: (
      <PageTitle title="Quản lý nhà cung cấp" element={<ProviderPage />} />
    ),
    icon: <CiUser size={16} />,
    breadcrumbs: [{ name: "Quản lý nhà cung cấp", path: "/provider" }],
  },
  {
    path: "config",
    name: "config",
    title: "Cấu hình",
    icon: <CiSettings size={16} />,
    children: [
      {
        index: true,
        element: <Navigate to={"unit"} replace />,
      },
      {
        path: "unit",
        name: "unit",
        title: "Quản lý đơn vị",
        element: <PageTitle title="Quản lý đơn vị" element={<UnitPage />} />,
        breadcrumbs: [{ name: "Quản lý đơn vị", path: "/config/unit" }],
      },
      {
        path: "table",
        name: "table",
        title: "Quản lý bàn",
        element: <PageTitle title="Quản lý bàn" element={<TablePage />} />,
        icon: <CiGrid41 size={16} />,
        breadcrumbs: [{ name: "Quản lý bàn", path: "/config/table" }],
      },
    ],
  },
  {
    path: "profile",
    name: "profile",
    title: "Profile",
    element: <PageTitle title="Profile" element={<ProfilePage />} />,
    icon: <CiUser size={16} />,
    breadcrumbs: [{ name: "Profile", path: "/profile" }],
  },
];
