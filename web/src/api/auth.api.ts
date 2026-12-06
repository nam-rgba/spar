import axiosInstance from "./axiosInstance";

export const authApi = {
  login: async (data: any) => {
    const response = await axiosInstance.post("/auth/login", data);
    return response.data;
  },

  register: async (data: any) => {
    const response = await axiosInstance.post("/auth/register", data);
    return response.data;
  },

  logout: async () => {
    const response = await axiosInstance.post("/auth/logout");
    return response.data;
  },

  verifyEmail: async (token: string) => {
    const response = await axiosInstance.get(
      `/auth/verify-email?token=${encodeURIComponent(token)}`,
    );
    return response.data;
  },

  profile: async () => {
    const response = await axiosInstance.get("/auth/profile");
    return response.data;
  },

  getGoogleAuthUrl: async () => {
    const response = await axiosInstance.get("/auth/google");
    return response.data;
  },
};
