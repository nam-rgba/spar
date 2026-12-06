import type {
  FindAllIngredientResponse,
  IngredientQuery,
} from "@/types/ingredient.dto";
import axiosInstance from "./axiosInstance";

export const ingredientApi = {
  // findall ==============================================================
  findAll: async (
    params: IngredientQuery,
    signal?: AbortSignal,
  ): Promise<FindAllIngredientResponse> => {
    const response = await axiosInstance.get("/ingredients", {
      params,
      signal,
    });
    return response.data.data;
  },

  // create ==============================================================
  create: async (payload: any): Promise<any> => {
    const response = await axiosInstance.post("/ingredients", payload);
    return response.data.data;
  },

  // update ==============================================================
  update: async (id: number, payload: any): Promise<any> => {
    const response = await axiosInstance.put(
      `/ingredients/${payload.id}`,
      payload,
    );
    return response.data.data;
  },
};
