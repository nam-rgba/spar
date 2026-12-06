import { DataSource, Repository, ILike } from 'typeorm'
import z from 'zod'
import { Store } from '~/entities/store.entity.js'
import { StoreQuery } from '~/entities/dto/store.dto.js'

export class StoreRepository {
  private repo: Repository<Store>

  constructor(appDataSource: DataSource) {
    this.repo = appDataSource.getRepository(Store)
  }

  // Find all stores
  public findAll = async (query: z.infer<typeof StoreQuery>) => {
    const { page, limit, search } = query
    const skip = (page - 1) * limit
    const qb = this.repo.createQueryBuilder('store')

    // lấy merchant
    qb.leftJoinAndSelect('store.merchant', 'merchant')

    if (search) {
      qb.where('store.name ILIKE :search', { search: `%${search}%` })
    }
    if (query.merchantId) {
      qb.andWhere('store.merchantId = :merchantId', { merchantId: query.merchantId })
    }
    qb.skip(skip).take(limit)
    const [stores, total] = await qb.getManyAndCount()
    return { stores, total }
  }

  // Find store by id
  public findById = async (id: number) => {
    return await this.repo.findOneBy({ id } as any)
  }

  // Create new store
  public create = async (entity: Partial<Store>) => {
    const newEntity = this.repo.create(entity)
    return await this.repo.save(newEntity)
  }

  // Update store by id
  public update = async (id: number, entity: Partial<Store>) => {
    await this.repo.update(id, entity)
    return await this.repo.findOneBy({ id } as any)
  }

  // Delete store by id
  public delete = async (id: number) => {
    return await this.repo.delete(id)
  }
}
