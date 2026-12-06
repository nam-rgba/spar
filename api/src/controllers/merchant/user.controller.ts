import { NextFunction, Request, Response } from 'express'
import { userService } from '~/container.js'
import { OKResponse } from '~/utils/success.res.js'

class UserController {
  getAll = async (req: Request) => {
    return new OKResponse('Get users successfully!', 200, await userService.getAll(req.query))
  }

  getById = async (req: Request) => {
    const id = Number(req.params.id)
    return new OKResponse('Get user successfully!', 200, await userService.getById(id))
  }
}

const userController = new UserController()
export default userController
