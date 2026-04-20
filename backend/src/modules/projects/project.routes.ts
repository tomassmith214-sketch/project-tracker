import { Router } from 'express';

import { authGuard } from '../../middlewares/authGuard';
import { asyncHandler } from '../../middlewares/asyncHandler';
import { validate } from '../../middlewares/validate';
import { commentRouter } from '../comments/comment.routes';

import { projectController } from './project.controller';
import { createProjectSchema, updateProjectSchema } from './project.schema';

export const projectRouter = Router();

projectRouter.use(authGuard);

projectRouter.get('/', asyncHandler(projectController.getAll));
projectRouter.get('/:id', asyncHandler(projectController.getById));
projectRouter.post('/', validate(createProjectSchema), asyncHandler(projectController.create));
projectRouter.patch('/:id', validate(updateProjectSchema), asyncHandler(projectController.update));
projectRouter.delete('/:id', asyncHandler(projectController.remove));
projectRouter.get('/:id/history', asyncHandler(projectController.getChangeLogs));
projectRouter.use('/:projectId/comments', commentRouter);
