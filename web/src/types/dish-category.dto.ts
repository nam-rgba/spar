import z from "zod";
import type { Store } from "./store.dto";
import type { FindAllBaseRespone } from "./base.type";

export const DishCategoryCreateDto = z.object({
  dishCategory: z.object({
    name: z.string().min(1).max(255),
  }),
});

export const DishCategoryUpdateDto = z.object({
  name: z.string().min(1).max(255).optional(),
});

export const DistQueryDto = z.object({
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  search: z.string().max(255).optional(),
});

export const DishCategoryQueryDto = DistQueryDto;

export type DishCateCreate = z.infer<typeof DishCategoryCreateDto>;
export type DishCateUpdate = z.infer<typeof DishCategoryUpdateDto>;
export type DishCateQuery = z.infer<typeof DistQueryDto>;

export interface DishCategory {
  id: number;
  name: string;
  storeId: number;
  store: Store;
  createdAt: Date;
  updatedAt: Date;
}

export interface FindAllDishCategoryResponse extends FindAllBaseRespone {
  dishCategories: DishCategory[];
}
