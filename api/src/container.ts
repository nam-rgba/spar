import { StoreRepository } from '~/repository/store.repository.js';
import { StoreService } from '~/services/store.service.js';
import { DishRepository } from '~/repository/dish.repository.js';
import { DishService } from '~/services/dish.service.js';
import { UnitRepository } from '~/repository/unit.repository.js'
import { UnitService } from '~/services/unit.service.js'
import { TableRepository } from '~/repository/table.repository.js'
import { TableService } from '~/services/table.service.js'
import { MaterialRepository } from '~/repository/material.repository.js'
import { MaterialService } from '~/services/material.service.js'
import { ProviderRepository } from '~/repository/provider.repository.js'
import { ProviderService } from '~/services/provider.service.js'
import { AppDataSource } from './loaders/typeorm.js'
import { IngredientRepository } from './repository/ingredient.repository.js'
import { OtpRepository } from './repository/otp.repository.js'
import { TokenRepository } from './repository/token.repository.js'
import { UserRepository } from './repository/user.repository.js'
import { AuthService } from './services/auth.service.js'
import { IngredientService } from './services/ingredient.service.js'
import { OTPService } from './services/otp.service.js'
import { SessionService } from './services/token.service.js'
import { UserService } from './services/user.service.js'

// for singleton pattern

// OTP
const otpRepo = new OtpRepository(AppDataSource)
export const otpService = new OTPService(otpRepo)

// user
const userRepo = new UserRepository(AppDataSource)
export const userService = new UserService(userRepo)

// auth
export const authService = new AuthService()

// session
const tokenRepo = new TokenRepository(AppDataSource)
export const sessionService = new SessionService(tokenRepo)


// store
const storeRepo = new StoreRepository(AppDataSource);
export const storeService = new StoreService(storeRepo);
