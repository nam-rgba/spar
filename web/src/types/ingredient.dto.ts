import z from "zod";
import type { Unit } from "./unit";

const IngredientQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
});

export const IngredientCreateSchema = z.object({
  name: z
    .string({
      message: "Name is required",
    })
    .min(2, { message: "Name is too short" })
    .max(255, { message: "Name is too long" }),
  price: z.coerce
    .number({
      message: "Price is required",
    })
    .min(0, { message: "Price must be a positive number" }),
});

export const IngredientParamsSchema = z.object({
  id: z.number().int().min(1, { message: "Invalid Ingredient ID" }),
});

export type IngredientQuery = z.infer<typeof IngredientQuery>;

export interface Ingredient {
  id: number;
  name: string;
  code: string;
  price: number;
  unit?: Unit;
}
