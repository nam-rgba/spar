import { Router } from 'express'
import authController from '~/controllers/merchant/auth.controller.js'
import AsyncHandler from '~/utils/async-handler.js'
import { authenticate } from '~/utils/auth/auth.js'

const router = Router()

router.post('/register', AsyncHandler(authController.register))
router.post('/login', AsyncHandler(authController.login))
router.get('/verify-email', AsyncHandler(authController.verifyEmail))

// need auth first
router.use(authenticate)
router.get('/profile', AsyncHandler(authController.getProfile))

export { router }
