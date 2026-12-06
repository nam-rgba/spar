import bcrypt from 'bcryptjs'
import { randomBytes } from 'crypto'
import { createTokenPair } from '~/utils/auth/auth.js'
import _ from 'lodash'
import { OtpTokenType } from '~/entities/otp.entity.js'
import axios from 'axios'
import { AuthProvider } from '~/entities/auth.entity.js'
import { BadRequestError } from '~/utils/error.res.js'
import { otpService, userService, sessionService } from '~/container.js'
import { sendVerificationEmail, sendWelcomeEmail } from './auth-email.service.js'
import { User } from '~/entities/user.entity.js'

const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token'
const GOOGLE_USERINFO_URL = 'https://www.googleapis.com/oauth2/v2/userinfo'

export class AuthService {
  register = async (email: string, password: string) => {
    // step 1: find if user exists
    const existingUser = await userService.checkEmailExists(email)

    if (existingUser) {
      throw new BadRequestError('User already exists')
    }

    //  step 2: hash password
    const hashedPassword = await bcrypt.hashSync(password, 10)

    // step 3: create user
    const newUser = await userService.create({ email, password: hashedPassword })

    // step 4:token setting
    if (!newUser) throw new BadRequestError('Create user failed')

    const accessKey = randomBytes(16).toString('hex')
    const refreshKey = randomBytes(16).toString('hex')

    const token = createTokenPair(
      {
        userId: newUser.id,
        email: newUser.email
      },
      accessKey,
      refreshKey
    )

    if (!token) throw new BadRequestError('Create token failed')

    const newUserWithToken = sessionService.upsertSession({
      userId: newUser.id,
      accessKey: accessKey,
      refreshKey: refreshKey,
      refreshToken: token.refreshToken
    })
    if (!newUserWithToken) throw new BadRequestError('Create token row failed!')

    const resUser = _.pick(newUser, ['id', 'email'])

    const otptoken = await otpService.createOtp({
      email: newUser.email,
      token: randomBytes(16).toString('hex'),
      expiresAt: new Date(Date.now() + 1 * 60 * 60 * 1000), // expires in 1 hours
      type: OtpTokenType.VERIFY_EMAIL,
      userId: newUser.id,
      createdAt: new Date()
    })

    if (!otptoken) throw new BadRequestError('Create otp token failed!')

    await sendVerificationEmail(newUser.email, otptoken.token)

    return { user: resUser, token }
  }

  login = async (email: string, password: string) => {
    const existingUser = await userService.getByEmail(email)
    if (!existingUser) {
      throw new BadRequestError('Email or password is incorrect')
    }

    const isPasswordValid = await bcrypt.compare(password, existingUser.password!)
    if (!isPasswordValid) {
      throw new BadRequestError('Email or password is incorrect')
    }

    let sentSuccess

    // kt xem đã validate chưa
    if (!existingUser.isVerify) {
      // nếu chưa validate thì tìm xem còn cái token cũ nào sót lại không
      sentSuccess = await this.resendVerifyEmail(existingUser)
    }
    // nếu đã validate rồi
    const accessKey = randomBytes(16).toString('hex')
    const refreshKey = randomBytes(16).toString('hex')

    // lấy danh sách storeId mà user có quyền truy cập
    const storeIds = existingUser.stores?.map((store) => store.id) || []

    const token = createTokenPair(
      {
        userId: existingUser.id,
        storeIds: storeIds
      },
      accessKey,
      refreshKey
    )

    if (!token) throw new BadRequestError('Create token failed')

    const newUserWithToken = sessionService.upsertSession({
      userId: existingUser.id!,
      accessKey: accessKey,
      refreshKey: refreshKey,
      refreshToken: token.refreshToken
    })
    if (!newUserWithToken) throw new BadRequestError('Create token row failed!')

    const resUser = _.pick(existingUser, ['id', 'email', 'avatar', 'name', 'isVerify'])
    return { user: resUser, token, sentSuccess }
  }

  verifyEmail = async (token: string) => {
    const otpRecord = await otpService.findByToken(token)
    if (!otpRecord) {
      throw new BadRequestError('Invalid or expired token')
    }

    if (otpRecord.expiresAt < new Date()) {
      throw new BadRequestError('Token has expired')
    }

    const user = await userService.getByEmail(otpRecord.email)
    if (!user) {
      throw new BadRequestError('User not found')
    }

    user.isVerify = true
    await userService.update(user.id!, { isVerify: true })

    // send welcome email
    await sendWelcomeEmail(user.email, user.name)

    return user
  }

  getGoogleAuthUrl = () => {
    const clientId = process.env.GG_OAUTH_CLIENT_ID
    const redirectUri = process.env.GG_OAUTH_REDIRECT_URI || 'http://localhost:3000/api/auth/google/callback'

    const params = new URLSearchParams({
      client_id: clientId!,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'email profile',
      access_type: 'offline',
      prompt: 'consent'
    })

    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  }

  googleLogin = async (code: string) => {
    const clientId = process.env.GG_OAUTH_CLIENT_ID
    const clientSecret = process.env.GG_OAUTH_CLIENT_SECRET
    const redirectUri = process.env.GG_OAUTH_REDIRECT_URI || 'http://localhost:3000/api/auth/google/callback'

    const tokenResponse = await axios.post(GOOGLE_TOKEN_URL, {
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code'
    })

    const { access_token } = tokenResponse.data

    const userInfoResponse = await axios.get(GOOGLE_USERINFO_URL, {
      headers: { Authorization: `Bearer ${access_token}` }
    })

    const { email, name, picture } = userInfoResponse.data

    if (!email) throw new BadRequestError('Cannot get email from Google')

    let user = await userService.getByEmail(email)
    const isNewUser = !user || !user.id

    if (!user || !user.id) {
      const newUser = await userService.create({
        email,
        name: name || '',
        password: null,
        avatar: picture || null,
        isVerify: true,
        authProvider: AuthProvider.GOOGLE
      } as any)
      user = { ...newUser }
    } else {
      if (!user.avatar && picture) {
        await userService.update(user.id, { avatar: picture })
        user.avatar = picture
      }
    }

    const accessKey = randomBytes(16).toString('hex')
    const refreshKey = randomBytes(16).toString('hex')

    const token = createTokenPair(
      {
        userId: user.id,
        email: user.email
      },
      accessKey,
      refreshKey
    )

    if (!token) throw new BadRequestError('Create token failed')

    const newUserWithToken = sessionService.upsertSession({
      userId: user.id!,
      accessKey: accessKey,
      refreshKey: refreshKey,
      refreshToken: token.refreshToken
    })
    if (!newUserWithToken) throw new BadRequestError('Create token row failed!')

    // send welcome email if user is new
    if (isNewUser) {
      await sendWelcomeEmail(user.email, user.name)
    }

    const resUser = _.pick(user, ['id', 'email', 'avatar', 'name'])
    return { user: resUser, token }
  }

  resendVerifyEmail = async (user: Partial<User>) => {
    const prevOtp = await otpService.findByEmail(user.email, {
      type: OtpTokenType.VERIFY_EMAIL
    })

    if (
      prevOtp && //nếu có
      !prevOtp.usedAt // chưa dùng
    ) {
      // xóa nó đi
      otpService.deleteByToken(prevOtp.token)
    }

    // tạo lại otp mới
    const otptoken = await otpService.createOtp({
      email: user.email,
      token: randomBytes(16).toString('hex'),
      expiresAt: new Date(Date.now() + 1 * 60 * 60 * 1000), // expires in 1 hours
      type: OtpTokenType.VERIFY_EMAIL,
      userId: user.id,
      createdAt: new Date()
    })
    const success = await sendVerificationEmail(user.email, otptoken.token)

    return success
  }

  getProfile = async (userId: number) => {
    const user = await userService.getById(userId)
    if (!user) throw new BadRequestError('User not found')
    return user
  }
}
