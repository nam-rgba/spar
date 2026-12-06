import type {
  FindAllMaterialResponse,
  MaterialQuery,
} from "@/types/material.dto";
import axiosInstance from "./axiosInstance";

export const materialApi = {
  findAll: async (
    params: MaterialQuery,
    signal?: AbortSignal,
  ): Promise<FindAllMaterialResponse> => {
    const response = await axiosInstance.get("/materials", {
      params,
      signal,
    });
    return response.data.data;
  },

  create: async (payload: object): Promise<unknown> => {
    const response = await axiosInstance.post("/materials", payload);
    return response.data.data;
  },

  update: async (id: number, payload: object): Promise<unknown> => {
    const response = await axiosInstance.put(`/materials/${id}`, payload);
    return response.data.data;
  },
};
