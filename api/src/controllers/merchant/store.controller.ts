import { NextFunction, Request, Response } from 'express'
import { storeService } from '~/container.js'
import { BadRequestError } from '~/utils/error.res.js'
import { CreatedResponse, OKResponse } from '~/utils/success.res.js'

class StoreMerchantController {
  getAll = async (req: Request, res: Response, next: NextFunction) => {
    return new OKResponse(
      'Get stores successfully!',
      200,
      await storeService.getAll(req.query as any, req.userId)
    ).send(res)
  }

  getById = async (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id)
    return new OKResponse('Get store successfully!', 200, await storeService.getById(id)).send(res)
  }

  create = async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.headers['x-user-id']

    if (!userId) {
      throw new BadRequestError('Request not valid')
    }

    req.body['merchantId'] = userId

    return new CreatedResponse('Create store successfully!', 201, await storeService.create(req.body)).send(res)
  }

  update = async (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id)
    return new OKResponse('Update store successfully!', 200, await storeService.update(id, req.body)).send(res)
  }

  delete = async (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id)
    return new OKResponse('Delete store successfully!', 200, await storeService.delete(id)).send(res)
  }
}

const storeMerchantController = new StoreMerchantController()
export default storeMerchantController
