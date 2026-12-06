import { useState } from "react";
import { Link, useLocation } from "react-router";
import { adminRoutes } from "@/routes/adminRoutes";
import type { Route } from "@/routes/routes";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

import { Logo } from "../common/Logo";
import { StoreHandle } from "./StoreHandle";
import { Button } from "antd";

const getAppRoutePath = (path: string) => `/app/${path}`;

const isPathActive = (pathname: string, path: string) => {
  const routePath = getAppRoutePath(path);
  return pathname === routePath || pathname.startsWith(`${routePath}/`);
};

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedRoutes, setExpandedRoutes] = useState<string[]>([]);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsCollapsed((previous) => !previous);
  };

  const isActiveRoute = (path: string) => {
    return isPathActive(location.pathname, path);
  };

  const isChildActive = (route: Route) =>
    route.children?.some(
      (child) => child.path && isActiveRoute(`${route.path}/${child.path}`),
    ) ?? false;

  const toggleRoute = (path: string) => {
    setExpandedRoutes((previous) =>
      previous.includes(path)
        ? previous.filter((item) => item !== path)
        : [...previous, path],
    );
  };

  return (
    <aside
      className={`${
        isCollapsed ? "w-16" : "w-70"
      } bg-white border-r border-gray-200 shadow-sm transition-all duration-500 flex flex-col`}
    >
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
        {!isCollapsed && (
          <div className="flex items-center space-x-2 p-4">
            <Logo />
          </div>
        )}

        <Button onClick={toggleSidebar} className="btn--small-action">
          {isCollapsed ? (
            <ChevronRight size={16} className="text-gray-600" />
          ) : (
            <ChevronLeft size={16} className="text-gray-600" />
          )}
        </Button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-3">
        <div className={`${isCollapsed ? "text-center" : ""}`}>
          <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-4 px-3">
            {!isCollapsed && "Menu"}
          </div>

          <ul className="space-y-1">
            {adminRoutes.map((route) => {
              if (route.hidden) return null;
              if (!route.path) return null;

              const hasChildren = Boolean(route.children?.length);
              const active = hasChildren
                ? isChildActive(route)
                : isActiveRoute(route.path);
              const expanded = active || expandedRoutes.includes(route.path);

              return (
                <li key={route.path}>
                  {hasChildren ? (
                    <button
                      type="button"
                      onClick={() => toggleRoute(route.path as string)}
                      className={`w-full cursor-pointer flex items-center ${
                        isCollapsed ? "justify-center" : "px-3"
                      } py-2! rounded-xs text-sm font-medium transition-all duration-200 group ${
                        active
                          ? "bg-primary/10 text-primary"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                      title={route.title}
                    >
                      <div className="text-md shrink-0 w-6 h-6 flex items-center justify-center">
                        {route.icon}
                      </div>
                      {!isCollapsed && (
                        <>
                          <span className="capitalize text-[12px] whitespace-nowrap truncate min-w-0 transition-opacity duration-200 text-left flex-1">
                            {route.title}
                          </span>
                          <ChevronDown
                            size={14}
                            className={`transition-transform ${
                              expanded ? "rotate-180" : ""
                            }`}
                          />
                        </>
                      )}
                    </button>
                  ) : (
                    <Link
                      to={getAppRoutePath(route.path)}
                      className={`flex items-center ${
                        isCollapsed ? "justify-center" : "px-3"
                      } py-2! rounded-xs text-sm font-medium transition-all duration-200 group ${
                        active
                          ? "bg-primary/10 text-primary"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                      title={route.title}
                    >
                      <div className="text-md shrink-0 w-6 h-6 flex items-center justify-center">
                        {route.icon}
                      </div>
                      {!isCollapsed && (
                        <span className="capitalize text-[12px] whitespace-nowrap truncate min-w-0 transition-opacity duration-200">
                          {route.title}
                        </span>
                      )}
                    </Link>
                  )}

                  {hasChildren && expanded && !isCollapsed && (
                    <ul className="ml-6 mt-1 space-y-1 border-l border-gray-200 pl-2">
                      {(route.children as Route[])?.map((child) => {
                        if (child.hidden || !child.path || child.index) {
                          return null;
                        }

                        const childPath = `${route.path}/${child.path}`;
                        const childActive =
                          location.pathname === getAppRoutePath(childPath);

                        return (
                          <li key={child.path}>
                            <Link
                              to={getAppRoutePath(childPath)}
                              className={`block rounded-xs px-3 py-2 text-[12px] transition-colors ${
                                childActive
                                  ? "bg-primary/10 font-medium text-primary"
                                  : "text-gray-600 hover:text-gray-900"
                              }`}
                            >
                              {child.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-gray-100">
        {!isCollapsed ? (
          <div className="space-y-3">
            <StoreHandle />
          </div>
        ) : (
          <div className="space-y-2"></div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
