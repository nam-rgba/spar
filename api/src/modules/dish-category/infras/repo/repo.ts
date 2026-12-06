import { DataSource, Repository } from 'typeorm'
import { IDishCategoryRepository } from '../../interface/index.js'
import { DishCateQuery } from '../../model/dish-category.dto.js'
import { DishCategory } from '../../model/dish-category.model.js'
import { NotFoundError } from '~/utils/error.res.js'

export class DishCategoryRepository implements IDishCategoryRepository {
  constructor(private readonly dataSource: DataSource) {
    this.repo = this.dataSource.getRepository(DishCategory)
  }

  private readonly repo: Repository<DishCategory>

  async create(data: Partial<DishCategory>): Promise<number> {
    const newDishCate = await this.repo.save(data)
    return newDishCate.id
  }

  async getOne(id: number): Promise<DishCategory> {
    const dishCate = await this.repo.findOneBy({ id })

    if (!dishCate) {
      throw new NotFoundError(`Dish category with id "${id}" not found.`)
    }

    return dishCate
  }

  async getAll(storeId: number, query: DishCateQuery) {
    const { page, limit, search } = query
    const skip = (page - 1) * limit

    const queryBuilder = this.repo.createQueryBuilder('dishCategory')

    queryBuilder.where('dishCategory.storeId = :storeId', { storeId })

    if (search) {
      queryBuilder.andWhere('dishCategory.name LIKE :name', { name: `%${search}%` })
    }

    const [dishCategories, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('dishCategory.createdAt', 'DESC')
      .getManyAndCount()

    return { dishCategories, total }
  }

  async update(data: DishCategory): Promise<boolean> {
    const result = await this.repo.update(data.id, data)
    return result.affected !== undefined && result.affected > 0
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.repo.softDelete(id)
    return result.affected !== undefined && result.affected > 0
  }

  async findByName(name: string): Promise<DishCategory | null> {
    const dishCate = await this.repo.findOneBy({ name })
    return dishCate || null
  }
}
