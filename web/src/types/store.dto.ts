import z from "zod";
import type { FindAllBaseRespone } from "./base.type";

const StoreQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
});

export const StoreCreateSchema = z.object({
  name: z
    .string({
      message: "Name is required",
    })
    .min(2, { message: "Name is too short" })
    .max(255, { message: "Name is too long" }),
  address: z
    .string({
      message: "Address is required",
    })
    .min(2, { message: "Address is too short" })
    .max(255, { message: "Address is too long" }),
});

export const StoreParamsSchema = z.object({
  id: z.number().int().min(1, { message: "Invalid Store ID" }),
});

export const StoreResponseSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  description: z.string().optional(),
  address: z.string(),
});

export type StoreType = z.infer<typeof StoreResponseSchema>;

export interface Store extends StoreType {}

export type StoreQuery = z.infer<typeof StoreQuery>;

export type StoreCreate = z.infer<typeof StoreCreateSchema>;

export interface FindAllStoreResponse extends FindAllBaseRespone {
  stores: Store[];
}
