import type { Dish } from "@/types/dish.type";
import axiosInstance from "./axiosInstance";

export const dishApi = {
  // findall ==============================================================
  findAll: async (params: any, signal?: AbortSignal): Promise<any> => {
    const response = await axiosInstance.get("/dishes", {
      params,
      signal,
    });
    return response.data.data;
  },

  // findone ==============================================================
  findOne: async (id: number, signal?: AbortSignal): Promise<Dish> => {
    const response = await axiosInstance.get(`/dishes/${id}`, {
      signal,
    });
    return response.data.data;
  },

  // create ==============================================================
  create: async (data: any): Promise<Dish> => {
    const response = await axiosInstance.post("/dishes", data);
    return response.data.data;
  },

  //  update ==============================================================
  update: async (id: number, data: any): Promise<Dish> => {
    const response = await axiosInstance.patch(`/dishes/${id}`, data);
    return response.data.data;
  },
};
