import type {
  FindAllTableResponse,
  Table,
  TableCreate,
  TableQuery,
} from "@/types/table.type";
import axiosInstance from "./axiosInstance";

export const tableApi = {
  findAll: async (
    params: TableQuery,
    signal?: AbortSignal,
  ): Promise<FindAllTableResponse> => {
    const response = await axiosInstance.get("/tables", {
      params,
      signal,
    });
    return response.data.data;
  },

  findOne: async (id: number, signal?: AbortSignal): Promise<Table> => {
    const response = await axiosInstance.get(`/tables/${id}`, {
      signal,
    });
    return response.data.data;
  },

  create: async (data: TableCreate): Promise<Table> => {
    const response = await axiosInstance.post("/tables", data);
    return response.data.data;
  },

  update: async (id: number, data: TableCreate): Promise<Table> => {
    const response = await axiosInstance.patch(`/tables/${id}`, data);
    return response.data.data;
  },

  delete: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/tables/${id}`);
  },
};
