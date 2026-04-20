import bcrypt from 'bcryptjs';

import { AppError, badRequest } from '../../errors';
import { signToken } from '../../utils/jwt';

import { authRepository } from './auth.repository';
import { LoginInput, RegisterInput } from './auth.schema';

export const authService = {
  async register(input: RegisterInput) {
    const existing = await authRepository.findUserByEmail(input.email);
    if (existing) {
      throw badRequest('Email is already registered');
    }

    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await authRepository.createUser(input.email, passwordHash);
    const token = signToken({ userId: user.id, email: user.email });

    return {
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    };
  },

  async login(input: LoginInput) {
    const user = await authRepository.findUserByEmail(input.email);
    if (!user) {
      throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
    }

    const isValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!isValid) {
      throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
    }

    const token = signToken({ userId: user.id, email: user.email });

    return {
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
      token,
    };
  },
};
