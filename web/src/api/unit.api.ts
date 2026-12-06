import type {
  FindAllUnitResponse,
  Unit,
  UnitCreate,
  UnitQuery,
} from "@/types/unit";
import axiosInstance from "./axiosInstance";

export const unitApi = {
  findAll: async (
    params: UnitQuery,
    signal?: AbortSignal,
  ): Promise<FindAllUnitResponse> => {
    const response = await axiosInstance.get("/units", {
      params,
      signal,
    });
    return response.data.data;
  },

  findOne: async (id: number, signal?: AbortSignal): Promise<Unit> => {
    const response = await axiosInstance.get(`/units/${id}`, {
      signal,
    });
    return response.data.data;
  },

  create: async (data: UnitCreate): Promise<Unit> => {
    const response = await axiosInstance.post("/units", data);
    return response.data.data;
  },

  update: async (id: number, data: UnitCreate): Promise<Unit> => {
    const response = await axiosInstance.patch(`/units/${id}`, data);
    return response.data.data;
  },
};
