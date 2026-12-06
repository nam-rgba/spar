import { BadRequestError } from '~/utils/error.res.js'
import { IDishCategoryRepository, IDishCategoryUseCase } from '../interface/index.js'
import { DishCateCreate, DishCateQuery } from '../model/dish-category.dto.js'
import { DishCategory } from '../model/dish-category.model.js'

export class DishCategoryCommandUseCase implements IDishCategoryUseCase {
  constructor(private readonly repository: IDishCategoryRepository) {}
  async createNewDishCategory(data: Partial<DishCategory>): Promise<number> {
    const categoryFound = await this.repository.findByName(data.name as string)

    if (categoryFound) {
      throw new BadRequestError(`Dish category with name "${data.name}" already exists.`)
    }
    const categoryId = await this.repository.create(data)
    return categoryId
  }

  async getAllDishCategories(
    storeId: number,
    query: DishCateQuery
  ): Promise<{ dishCategories: DishCategory[]; total: number }> {
    const { dishCategories, total } = await this.repository.getAll(storeId, query)
    return { dishCategories, total }
  }

  updateDishCategory: (data: Partial<DishCategory>) => Promise<boolean>
  deleteDishCategory: (id: number) => Promise<boolean>
  getOneDishCategory: (id: number) => Promise<DishCategory>
  findDishCategoryByName: (name: string) => Promise<DishCategory | null>
}
