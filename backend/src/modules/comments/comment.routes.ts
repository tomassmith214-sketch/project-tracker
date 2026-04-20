import { Router } from 'express';

import { asyncHandler } from '../../middlewares/asyncHandler';
import { validate } from '../../middlewares/validate';

import { commentController } from './comment.controller';
import { createCommentSchema } from './comment.schema';

export const commentRouter = Router({ mergeParams: true });

commentRouter.get('/', asyncHandler(commentController.getByProjectId));
commentRouter.post('/', validate(createCommentSchema), asyncHandler(commentController.create));
commentRouter.delete('/:commentId', asyncHandler(commentController.remove));
