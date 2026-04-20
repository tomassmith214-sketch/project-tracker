import { NextFunction, Request, Response } from 'express';

import { AppError } from '../errors';
import { verifyToken } from '../utils/jwt';

export interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    email: string;
  };
}

export const authGuard = (req: Request, _res: Response, next: NextFunction): void => {
  const authHeader = req.header('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    next(new AppError('Unauthorized', 401, 'UNAUTHORIZED'));
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();

  try {
    const payload = verifyToken(token);
    (req as AuthenticatedRequest).user = {
      userId: payload.userId,
      email: payload.email,
    };
    next();
  } catch {
    next(new AppError('Invalid or expired token', 401, 'UNAUTHORIZED'));
  }
};
