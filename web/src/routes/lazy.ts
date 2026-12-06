import React from "react";

export const Landing = React.lazy(() => import("@/pages/Landing"));
export const NotFound = React.lazy(() => import("@/pages/NotFound"));
export const GoogleCallback = React.lazy(
  () => import("@/pages/auth/components/GoogleCallback"),
);

export const Dashboard = React.lazy(
  () => import("@/pages/dashboard/Dashboard"),
);
export const ProfilePage = React.lazy(
  () => import("@/pages/profile/ProfilePage"),
);
