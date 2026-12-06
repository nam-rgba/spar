import axiosInstance from "./axiosInstance";
import type { NotificationResponse } from "@/types/notification.type";

export const notificationApi = {
  getNotifications: async (page: number = 1, limit: number = 20) => {
    const response = await axiosInstance.get<NotificationResponse>(
      "/notifications",
      {
        params: { page, limit },
      },
    );
    return response.data;
  },

  markAsRead: async (id: number) => {
    const response = await axiosInstance.patch(`/notifications/${id}/read`);
    return response.data;
  },
};
