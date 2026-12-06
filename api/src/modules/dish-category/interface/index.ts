import { DishCateQuery } from '../model/dish-category.dto.js'
import { DishCategory } from '../model/dish-category.model.js'

export interface IDishCategoryCommandUseCase {
  createNewDishCategory: (data: Partial<DishCategory>) => Promise<number>
  updateDishCategory: (data: Partial<DishCategory>) => Promise<boolean>
  deleteDishCategory: (id: number) => Promise<boolean>
}

export interface IDishCategoryQueryUseCase {
  getAllDishCategories: (
    storeId: number,
    query: DishCateQuery
  ) => Promise<{ dishCategories: DishCategory[]; total: number }>
  getOneDishCategory: (id: number) => Promise<DishCategory>
  findDishCategoryByName: (name: string) => Promise<DishCategory | null>
}

export interface IDishCategoryUseCase extends IDishCategoryCommandUseCase, IDishCategoryQueryUseCase {}

export interface IDishCategoryCommandRepository {
  create: (data: Partial<DishCategory>) => Promise<number>
  update: (data: DishCategory) => Promise<boolean>
  delete: (id: number) => Promise<boolean>
}

export interface IDishCategoryQueryRepository {
  getAll: (storeId: number, query: DishCateQuery) => Promise<{ dishCategories: DishCategory[]; total: number }>
  getOne: (id: number) => Promise<DishCategory>
  findByName: (name: string) => Promise<DishCategory | null>
}

export interface IDishCategoryRepository extends IDishCategoryCommandRepository, IDishCategoryQueryRepository {}
