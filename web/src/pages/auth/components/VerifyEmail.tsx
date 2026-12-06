import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import "./Form.scss";
import { authApi } from "@/api/auth.api";
import { Logo } from "@/components/common/Logo";
import AppLoading from "@/pages/AppLoading";

type VerifyState = "loading" | "success" | "error";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [state, setState] = useState<VerifyState>(() =>
    token ? "loading" : "error",
  );

  useEffect(() => {
    if (!token) return;

    let isMounted = true;

    authApi
      .verifyEmail(token)
      .then(() => {
        if (isMounted) {
          setState("success");
        }
      })
      .catch(() => {
        if (isMounted) {
          setState("error");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [token]);

  if (state == "loading") {
    return (
      <div className="email-container">
        <div className="logo-container">
          <Logo className="w-fit" />
        </div>
        <div className="flex flex-col items-center text-center gap-4 mt-6">
          <AppLoading></AppLoading>
          <h1 className="text-xl font-semibold text-blue">
            Đang xác thực email của bạn...
          </h1>
          <p className="text-gray-500 text-sm">
            Vui lòng đợi trong khi email đang được xác nhận.
          </p>
        </div>
      </div>
    );
  }

  if (state === "success") {
    // if (true) {
    return (
      <div className="email-container">
        <div className="logo-container">
          <Logo className="w-fit" />
        </div>
        <div className="flex flex-col items-center text-center gap-4 mt-6">
          <h1 className="text-2xl font-semibold text-green-600">
            Đã xác thực thành công!
          </h1>
          <p className="text-gray-500 text-sm ">
            Email của bạn đã được xác thực thành công. Bây giờ bạn có thể đăng
            nhập và bắt đầu sử dụng hệ thống!
          </p>
        </div>
        <div className="text-sm text-gray-400 mt-2 w-full text-center">
          <Link to="/login" className="text-blue-600 font-medium  underline">
            Đăng nhập
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="email-container">
      <div className="logo-container">
        <Logo className="w-fit" />
      </div>
      <div className="flex flex-col items-center text-center gap-4 mt-6">
        <h1 className="text-2xl font-semibold text-red-600">
          Xác thực thất bại
        </h1>
        <p className="text-gray-500 text-sm ">
          Đường dẫn không hợp lệ hoặc đã hết hạn, vui lòng thử lại sau
        </p>
      </div>
      <div className="text-sm text-gray-400 mt-2 w-full text-center">
        <Link to="/register" className="text-blue-600 font-medium underline">
          Trở về trang đăng ký
        </Link>
      </div>
    </div>
  );
};

export default VerifyEmail;
