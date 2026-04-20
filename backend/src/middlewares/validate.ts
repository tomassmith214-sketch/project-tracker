import { NextFunction, Request, Response } from 'express';
import { ZodError, ZodSchema } from 'zod';

import { AppError } from '../errors/AppError';

export const validate =
  (schema: ZodSchema) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        next(
          new AppError(
            err.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join(', '),
            400,
            'VALIDATION_ERROR',
          ),
        );
      } else {
        next(err);
      }
    }
  };
