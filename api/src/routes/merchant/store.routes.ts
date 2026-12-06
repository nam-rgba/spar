import { Router } from 'express'
import storeController from '~/controllers/merchant/store.controller.js'
import { StoreCreateSchema, StoreParamsSchema, StoreQuery } from '~/entities/dto/store.dto.js'
import { validate } from '~/middlewares/validate.js'
import AsyncHandler from '~/utils/async-handler.js'

const storeMerchantRourte = Router()

storeMerchantRourte.get(
  '/',
  validate({
    query: StoreQuery
  }),
  AsyncHandler(storeController.getAll)
)

storeMerchantRourte.get(
  '/:id',
  validate({
    params: StoreParamsSchema
  }),
  AsyncHandler(storeController.getById)
)

storeMerchantRourte.post(
  '/',
  validate({
    body: StoreCreateSchema
  }),
  AsyncHandler(storeController.create)
)

storeMerchantRourte.put(
  '/:id',
  validate({
    params: StoreParamsSchema,
    body: StoreCreateSchema
  }),
  AsyncHandler(storeController.update)
)

storeMerchantRourte.delete(
  '/:id',
  validate({
    params: StoreParamsSchema
  }),
  AsyncHandler(storeController.delete)
)

export { storeMerchantRourte }
