import type {
  FindAllStoreResponse,
  Store,
  StoreCreate,
  StoreQuery,
} from "@/types/store.dto";
import axiosInstance from "./axiosInstance";

export const storeApi = {
  // findall ==============================================================
  findAll: async (
    params: StoreQuery,
    signal?: AbortSignal,
  ): Promise<FindAllStoreResponse> => {
    const response = await axiosInstance.get("/stores", {
      params,
      signal,
    });
    return response.data.data;
  },

  // findone ==============================================================
  findOne: async (id: number, signal?: AbortSignal): Promise<Store> => {
    const response = await axiosInstance.get(`/stores/${id}`, {
      signal,
    });
    return response.data.data;
  },

  // create ==============================================================
  create: async (data: StoreCreate): Promise<Store> => {
    const response = await axiosInstance.post("/stores", data);
    return response.data.data;
  },
};
