import { Router } from 'express';

import { asyncHandler } from '../../middlewares/asyncHandler';
import { validate } from '../../middlewares/validate';

import { authController } from './auth.controller';
import { loginSchema, registerSchema } from './auth.schema';

export const authRouter = Router();

authRouter.post('/register', validate(registerSchema), asyncHandler(authController.register));
authRouter.post('/login', validate(loginSchema), asyncHandler(authController.login));
