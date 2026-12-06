import type {
  DishCateCreate,
  DishCateQuery,
  DishCateUpdate,
  DishCategory,
  FindAllDishCategoryResponse,
} from "@/types/dish-category.dto";
import axiosInstance from "./axiosInstance";

export const dishCategoryApi = {
  findAll: async (
    params: DishCateQuery,
    signal?: AbortSignal,
  ): Promise<FindAllDishCategoryResponse> => {
    const response = await axiosInstance.get("/dish-categories", {
      params,
      signal,
    });
    return response.data.data;
  },

  create: async (data: DishCateCreate): Promise<DishCategory> => {
    const response = await axiosInstance.post("/dish-categories", data);
    return response.data.data;
  },

  update: async (id: number, data: DishCateUpdate): Promise<DishCategory> => {
    const response = await axiosInstance.patch(`/dish-categories/${id}`, data);
    return response.data.data;
  },

  delete: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/dish-categories/${id}`);
  },
};
