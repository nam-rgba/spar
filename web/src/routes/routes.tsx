import { createBrowserRouter, type RouteObject } from "react-router";
import { publicPermission } from "./publicPermission";
import PageTitle from "./PageTitle";

import { AuthLayout } from "@/pages/auth/Layout";
import { adminRoutes } from "./adminRoutes";
import { AuthProvider } from "@/provider/AuthProvider";
import Layout from "@/pages/Layout";
import { GoogleCallback, Landing, NotFound } from "./lazy";

export type Route = RouteObject & {
  title?: string;
  icon?: React.ReactNode;
  breadcrumbs?: { name: string; path: string }[];
  hidden?: boolean;
  name?: string;
  children?: Route[];
};

const publicRoutes = createBrowserRouter([
  {
    path: publicPermission.landing,
    element: <PageTitle title="" element={<Landing />} />,
  },
  {
    path: publicPermission.notFound,
    element: <PageTitle title="404" element={<NotFound />} />,
  },
  {
    path: publicPermission.login,
    element: <PageTitle title="Login" element={<AuthLayout type="login" />} />,
  },
  {
    path: publicPermission.register,
    element: (
      <PageTitle title="Register" element={<AuthLayout type="register" />} />
    ),
  },
  {
    path: publicPermission.emailSent,
    element: (
      <PageTitle
        title="Email Sent"
        element={<AuthLayout type="email-sent" />}
      />
    ),
  },
  {
    path: publicPermission.verifyEmail,
    element: (
      <PageTitle
        title="Verify Email"
        element={<AuthLayout type="verify-email" />}
      />
    ),
  },
  {
    path: "/auth/google/callback",
    element: <PageTitle title="Google Login" element={<GoogleCallback />} />,
  },

  {
    children: adminRoutes,
    element: <AuthProvider children={<Layout />} />,
    path: "/app",
  },
]);

export { publicRoutes };
