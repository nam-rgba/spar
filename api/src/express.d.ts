declare global {
  namespace Express {
    interface Request {
      validatedQuery: QueryDto
      storeId?: number
      userId?: number
      user: any
    }
  }
}

export {}
