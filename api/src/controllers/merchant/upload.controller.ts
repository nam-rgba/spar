import { Request, Response, NextFunction } from 'express'

import path from 'path'
import { CloudinaryService } from '~/services/file.service.js'
import { BadRequestError } from '~/utils/error.res.js'
import { SuccessResponse } from '~/utils/success.res.js'

interface MulterRequest extends Request {
  file?: any
}

class UploadController {
  uploadImage = async (req: MulterRequest, res: Response, next: NextFunction) => {
    const { file } = req

    if (!file) {
      throw new BadRequestError('No file uploaded')
    }

    const absolutePath = path.resolve(file.path)

    new SuccessResponse({
      message: 'Upload image successfully',
      statusCode: 200,
      data: await CloudinaryService.uploadImageFromLocal({
        filePath: absolutePath,
        folder: 'expensee',
        resourceType: 'image'
      })
    }).send(res)
  }
}

const uploadController = new UploadController()

export { uploadController }
