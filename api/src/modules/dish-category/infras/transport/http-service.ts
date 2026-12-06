import { Request, Response } from 'express'
import { IDishCategoryUseCase } from '../../interface/index.js'
import { DishCategoryCreateDto } from '../../model/dish-category.dto.js'
import { BadRequestError } from '~/utils/error.res.js'
import { CreatedResponse, SuccessResponse } from '~/utils/success.res.js'

export class DishCategoryHttpService {
  constructor(private readonly usecase: IDishCategoryUseCase) {}

  async createNewDishCategory(req: Request, res: Response) {
    const { data, success, error } = DishCategoryCreateDto.safeParse(req.body)

    if (!success) {
      throw new BadRequestError(`Invalid request body: ${error.message}`)
    }

    const storeId = req.storeId as number
    const categoryId = await this.usecase.createNewDishCategory({ ...data.dishCategory, storeId })

    return new CreatedResponse('Dish category created successfully', 200, { categoryId }).send(res)
  }

  async getAllDishCategories(req: Request, res: Response) {
    const storeId = req.storeId as number
    const query = req.query as any

    return new SuccessResponse({
      message: 'Dish categories retrieved successfully',
      statusCode: 200,
      data: await this.usecase.getAllDishCategories(storeId, query)
    }).send(res)
  }
}
