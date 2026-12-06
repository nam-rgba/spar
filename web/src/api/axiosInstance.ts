import axios from "axios";
import { alert } from "@/provider/AlertService";
import { getAccessToken, getSelectedStoreId, getUserId } from "@/helpers/auth";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 120000,
});

export interface Query {
  page: number;
  limit: number;
  [key: string]: any;
}

// Interceptor: Thêm token vào header trước khi gửi request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    const userId = getUserId();
    const selectedStoreId = getSelectedStoreId();
    if (token) {
      config.headers["access-token"] = `${token}`;
    }

    if (userId) {
      config.headers["x-user-id"] = userId;
    }

    if (selectedStoreId) {
      config.headers["x-store-id"] = selectedStoreId;
    }

    if (!config.headers["Content-Type"]) {
      config.headers["Content-Type"] = "application/json";
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

const ignoreStatuses = [200];

// ✅ Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    if (!ignoreStatuses.includes(response.status)) {
      alert(response.data?.message, "success");
    }
    return response;
  },
  (error) => {
    if (error.response) {
      const { data } = error.response;
      alert(data?.message || "Có lỗi xảy ra.", "error");
    } else {
      alert("Lỗi mạng hoặc máy chủ không phản hồi.", "error");
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
