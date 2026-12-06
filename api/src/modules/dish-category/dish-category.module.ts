import { DataSource } from 'typeorm'
import { DishCategoryRepository } from './infras/repo/repo.js'
import { DishCategoryCommandUseCase } from './usecase/command.js'
import { DishCategoryHttpService } from './infras/transport/http-service.js'
import { Router } from 'express'
import { tenantAuth } from '~/middlewares/tenant.js'

export const DishCategoryModule = (dataSource: DataSource) => {
  const repository = new DishCategoryRepository(dataSource)
  const usecase = new DishCategoryCommandUseCase(repository)
  const httpService = new DishCategoryHttpService(usecase)

  const router = Router()

  // tenant auth
  router.use(tenantAuth)
  router.post('/', (req, res) => httpService.createNewDishCategory(req, res))
  router.get('/', (req, res) => httpService.getAllDishCategories(req, res))

  return router
}
