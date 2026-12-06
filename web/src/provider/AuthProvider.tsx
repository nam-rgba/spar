import { authApi } from "@/api/auth.api";
import { getAccessToken } from "@/helpers/auth";
import AppLoading from "@/pages/AppLoading";
import { useAppDispatch } from "@/store/hook";
import { logout } from "@/store/slices/auth.reducer";
import { clearStore } from "@/store/slices/store.reducer";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router";

const whiteList = ["/login", "/register", "/forgot-password", "/"];

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const token = getAccessToken();
  const dispatch = useAppDispatch();
  const location = useLocation();

  const intendedPath = useRef(location.pathname);

  const handleAuth = useCallback(async () => {
    try {
      const data = await authApi.profile();
      // dispatch(setUser(data.metadata));

      if (intendedPath.current === "/" || intendedPath.current === "") {
        navigate("/team");
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      dispatch(logout());
      dispatch(clearStore());
      navigate("/login");
    } finally {
      setIsLoaded(true);
    }
  }, [intendedPath, navigate]);

  useEffect(() => {
    if (!whiteList.includes(location.pathname)) {
      if (!token) {
        navigate("/login");
      } else {
        intendedPath.current = location.pathname;
        handleAuth();
      }
    } else {
      setTimeout(() => setIsLoaded(true), 0);
    }
  }, [location.pathname, token, navigate, handleAuth]);

  if (!isLoaded) {
    return <AppLoading />;
  }

  return <>{children}</>;
};
