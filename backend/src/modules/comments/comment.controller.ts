import { Request, Response } from 'express';

import { AuthenticatedRequest } from '../../middlewares/authGuard';

import { commentService } from './comment.service';

export const commentController = {
  async getByProjectId(req: Request, res: Response): Promise<void> {
    const userId = (req as AuthenticatedRequest).user.userId;
    const comments = await commentService.getByProjectId(Number(req.params.projectId), userId);
    res.json(comments);
  },

  async create(req: Request, res: Response): Promise<void> {
    const userId = (req as AuthenticatedRequest).user.userId;
    const comment = await commentService.create(Number(req.params.projectId), userId, req.body);
    res.status(201).json(comment);
  },

  async remove(req: Request, res: Response): Promise<void> {
    await commentService.remove(Number(req.params.commentId));
    res.status(204).send();
  },
};
