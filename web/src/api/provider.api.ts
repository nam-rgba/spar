import type {
  FindAllProviderResponse,
  Provider,
  ProviderCreate,
  ProviderQuery,
} from "@/types/provider.dto";
import axiosInstance from "./axiosInstance";

export const providerApi = {
  findAll: async (
    params: ProviderQuery,
    signal?: AbortSignal,
  ): Promise<FindAllProviderResponse> => {
    const response = await axiosInstance.get("/providers", {
      params,
      signal,
    });
    return response.data.data;
  },

  create: async (data: ProviderCreate): Promise<Provider> => {
    const response = await axiosInstance.post("/providers", data);
    return response.data.data;
  },

  update: async (id: number, data: ProviderCreate): Promise<Provider> => {
    const response = await axiosInstance.patch(`/providers/${id}`, data);
    return response.data.data;
  },
};
