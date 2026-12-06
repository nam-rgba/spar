import { Router } from 'express'
import ingredientRouter from './ingredient.routes.js'
import { router as authRouter } from './auth.routes.js'
import { dishMerchantRouter } from './dish.routes.js'
import { storeMerchantRourte } from './store.routes.js'
import { unitRouter } from './unit.routes.js'
import { tableRouter } from './table.routes.js'
import { materialRouter } from './material.routes.js'
import { providerRouter } from './provider.routes.js'
import { authenticate } from '~/utils/auth/auth.js'
import { tenantAuth } from '~/middlewares/tenant.js'
import { AppDataSource } from '~/loaders/typeorm.js'
import { DishCategoryModule } from '~/modules/dish-category/dish-category.module.js'

const merchantRouter = Router()

// get health check
merchantRouter.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' })
})

// auth
merchantRouter.use('/auth', authRouter)

// authenticate
merchantRouter.use(authenticate)
merchantRouter.use('/stores', storeMerchantRourte)

merchantRouter.use('/dish-categories', DishCategoryModule(AppDataSource))

// required store for any action
merchantRouter.use(tenantAuth)

// module routes <<<================================================>>>
merchantRouter.use('/ingredients', ingredientRouter)
merchantRouter.use('/dishes', dishMerchantRouter)
merchantRouter.use('/units', unitRouter)
merchantRouter.use('/tables', tableRouter)
merchantRouter.use('/materials', materialRouter)
merchantRouter.use('/providers', providerRouter)

export { merchantRouter }
