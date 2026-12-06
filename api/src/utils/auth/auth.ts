import { sessionService } from '~/container.js'
import AsyncHandler from '../async-handler.js'
import { UnauthorizedError } from '../error.res.js'
import { Request, Response, NextFunction } from 'express'
import jwt, { JwtPayload } from 'jsonwebtoken'

const HEADER = {
  ACESSTOKEN: 'access-token',
  CLIENT_ID: 'x-user-id'
}

const createTokenPair = (payload: any, accessKey: string, refreshKey: string) => {
  try {
    const accessToken = jwt.sign(payload, accessKey, {
      expiresIn: '2 days'
    })
    const refreshToken = jwt.sign(payload, refreshKey, {
      expiresIn: '7 days'
    })

    return { accessToken, refreshToken }
  } catch (err) {
    console.log(err)
  }
}

const authenticate = AsyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.headers[HEADER.CLIENT_ID]
  if (!userId) throw new UnauthorizedError('Unauthorized, missing client id!')

  const accessToken = req.headers[HEADER.ACESSTOKEN]
  if (!accessToken) throw new UnauthorizedError('Unauthorized, missing access token!')

  const foundKey = await sessionService.getAccessKey(Number(userId))
  if (!foundKey) throw new UnauthorizedError('Unauthorized, invalid client!')

  let decoded: JwtPayload | string

  try {
    decoded = jwt.verify(accessToken as string, foundKey)
  } catch (error) {
    throw new UnauthorizedError('Unauthorized, invalid token!')
  }

  if (userId != (decoded as any).userId) throw new UnauthorizedError('Unauthorized, invalid user!')

  req.user = decoded as JwtPayload
  req.userId = (decoded as any).userId

  return next()
})

export { createTokenPair, authenticate }
