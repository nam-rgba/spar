import { StoreRepository } from '~/repository/store.repository.js'
import _ from 'lodash'
const { pick } = _

export class StoreService {
  constructor(repo: StoreRepository) {
    this.repo = repo
  }

  private repo: StoreRepository

  public getAll = async (query: any, userId: number) => {
    return await this.repo.findAll({
      ...query,
      merchantId: userId
    })
  }

  public getById = async (id: number) => {
    const entity = await this.repo.findById(id)
    if (!entity) throw new Error(`Store with id ${id} not found`)
    return pick(entity, ['id', 'name', 'description', 'isVerify'])
  }

  public create = async (payload: any) => {
    return await this.repo.create(payload)
  }

  public update = async (id: number, payload: any) => {
    return await this.repo.update(id, payload)
  }

  public delete = async (id: number) => {
    return await this.repo.delete(id)
  }
}
