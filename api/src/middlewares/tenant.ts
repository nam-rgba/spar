import { Request, Response, NextFunction } from 'express'
import { BadRequestError } from '~/utils/error.res.js'

export function tenantAuth(req: Request, res: Response, next: NextFunction) {
  let parsedStoreId: number | undefined = undefined

  // check store id hop le
  const storeId = req.headers['x-store-id']
  if (!storeId) {
    throw new BadRequestError('Vui lòng request từ cửa hàng!')
  }

  // check user co quyen truy cap vao store hay khong
  const userId = req.user?.userId as number | undefined
  if (!userId) {
    throw new BadRequestError('Xác thực người dùng thất bại, vui lòng đăng nhập lại!')
  }

  const storeIds = req.user?.storeIds as number[] | undefined
  parsedStoreId = Number(storeId)

  if (!storeIds || !storeIds.includes(parsedStoreId)) {
    throw new BadRequestError('Người dùng không có quyền truy cập vào cửa hàng này!')
  }

  if (isNaN(parsedStoreId) || parsedStoreId <= 0) {
    throw new BadRequestError('Request từ cửa hàng không hợp lệ!')
  }

  req.storeId = parsedStoreId
  next()
}
