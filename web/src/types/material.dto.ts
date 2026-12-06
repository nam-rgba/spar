import z from "zod";
import type { Unit } from "./unit";

const MaterialQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
});

export type MaterialQuery = z.infer<typeof MaterialQuery>;

export interface Material {
  id: number;
  name: string;
  code: string;
  price: number;
  unit?: Unit;
}

export interface FindAllMaterialResponse {
  materials: Material[];
  total: number;
}
