import z from "zod";
import type { FindAllBaseRespone } from "./base.type";

export const ProviderQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
});
export type ProviderQuery = z.infer<typeof ProviderQuery>;

export const ProviderCreateSchema = z.object({
  provider: z.object({
    name: z.string().min(1, { message: "Provider name is required" }).max(255),
    contactName: z.string().max(255).optional(),
    phone: z.string().max(50).optional(),
    email: z.string().email().max(255).optional(),
    address: z.string().max(255).optional(),
    description: z.string().optional(),
  }),
});
export type ProviderCreate = z.infer<typeof ProviderCreateSchema>;

export const ProviderParamsSchema = z.object({
  id: z.coerce.number().int().min(1, { message: "Invalid provider ID" }),
});

export const ProviderResponseSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  contactName: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  address: z.string().optional(),
  description: z.string().optional(),
});

export interface Provider {
  id: number;
  name: string;
  contactName?: string;
  phone?: string;
  email?: string;
  address?: string;
  description?: string;
}

export interface FindAllProviderResponse extends FindAllBaseRespone {
  providers: Provider[];
}
