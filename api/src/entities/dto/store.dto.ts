import z from 'zod'

export const StoreQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  merchantId: z.number().optional()
})

export const StoreCreateSchema = z.object({
  name: z
    .string({
      message: 'Name is required'
    })
    .min(2, { message: 'Name is too short' })
    .max(255, { message: 'Name is too long' }),
  address: z
    .string({
      message: 'Address is required'
    })
    .min(2, { message: 'Address is too short' })
    .max(255, { message: 'Address is too long' }),
  description: z.string().optional(),
  logo: z.string().optional()
})

export const StoreParamsSchema = z.object({
  id: z.coerce.number().int().min(1, { message: 'Invalid store ID' })
})

export const StoreResponseSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  description: z.string().optional(),
  address: z.string()
})

export type StoreResponse = z.infer<typeof StoreResponseSchema>
