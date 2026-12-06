import { useState } from "react";
import { Bell, Search, Settings, User, LogOut, UserCircle } from "lucide-react";
import { Badge, Avatar, Dropdown, Input, Popover, Button } from "antd";
import type { MenuProps } from "antd";
import HeaderBreadcrumbs from "./HeaderBreadcrumbs";
import { useAppSelector, useAppDispatch } from "@/store/hook";
import { useNavigate } from "react-router";
import { logout } from "@/store/slices/auth.reducer";
import NotificationList from "@/components/notification/NotificationList";
import { SelectLanguage } from "./SelectLanguage";
import { CiBellOn } from "react-icons/ci";
import { clearStore } from "@/store/slices/store.reducer";

const Header = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const user = useAppSelector((state) => state.auth.user);
  // const unreadCount = useAppSelector((state) => state.notification.unreadCount);
  const dispatch = useAppDispatch();

  const [openNotifications, setOpenNotifications] = useState(false);

  const userMenuItems: MenuProps["items"] = [
    {
      key: "profile",
      label: "Profile",
      icon: <UserCircle size={16} />,
    },
    {
      key: "settings",
      label: "Settings",
      icon: <Settings size={16} />,
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      label: "Logout",
      icon: <LogOut size={16} />,
      danger: true,
    },
  ];

  const handleMenuClick: MenuProps["onClick"] = (e) => {
    console.log("Menu clicked:", e.key);
    // Handle menu actions here
    if (e.key === "logout") {
      dispatch(logout());
      dispatch(clearStore());

      navigate("/login");
    } else if (e.key === "profile") {
      navigate("/profile");
    } else if (e.key === "settings") {
      // Navigate to settings page
      navigate("/settings");
    }
  };

  return (
    <header className="h-16 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:block">
            <HeaderBreadcrumbs />
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-8 hidden sm:block">
          <Input
            placeholder="Search anything..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full"
            size="middle"
            allowClear
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <Popover
            content={
              <NotificationList
                onItemClick={() => setOpenNotifications(false)}
              />
            }
            trigger="click"
            open={openNotifications}
            onOpenChange={setOpenNotifications}
            placement="bottomRight"
            arrow={false}
            overlayInnerStyle={{
              padding: 0,
              borderRadius: "0.75rem",
              overflow: "hidden",
            }}
          >
            <Badge count={2} className=" cursor-pointer">
              <Button className="btn--small-action ">
                <CiBellOn size={20} />
              </Button>
            </Badge>
          </Popover>

          {/* Language Selector */}
          <SelectLanguage />

          {/* User Profile Dropdown */}
          <Dropdown
            menu={{ items: userMenuItems, onClick: handleMenuClick }}
            trigger={["click"]}
            placement="bottomRight"
            arrow
          >
            <div className="flex items-center gap-3  cursor-pointer hover:bg-gray-50 rounded-lg px-2 py-1 transition-colors">
              <Avatar
                size="default"
                src={
                  user?.avatar ||
                  "https://avatars.githubusercontent.com/u/12345678?v=4"
                }
                icon={<User />}
                className="shadow-sm mr-2"
              />
              <div className="hidden md:block text-left">
                <div className="text-sm font-medium text-gray-700">
                  {user?.name || "--"}
                </div>
                <div className="text-xs text-gray-500">
                  {user?.email || "--"}
                </div>
              </div>
            </div>
          </Dropdown>
        </div>
      </div>
    </header>
  );
};

export default Header;
