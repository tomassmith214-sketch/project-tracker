import { Request, Response } from 'express';

import { AuthenticatedRequest } from '../../middlewares/authGuard';

import { projectService } from './project.service';

export const projectController = {
  async getAll(req: Request, res: Response): Promise<void> {
    const userId = (req as AuthenticatedRequest).user.userId;
    const projects = await projectService.getAll(userId);
    res.json(projects);
  },

  async getById(req: Request, res: Response): Promise<void> {
    const userId = (req as AuthenticatedRequest).user.userId;
    const project = await projectService.getById(Number(req.params.id), userId);
    res.json(project);
  },

  async create(req: Request, res: Response): Promise<void> {
    const userId = (req as AuthenticatedRequest).user.userId;
    const project = await projectService.create(userId, req.body);
    res.status(201).json(project);
  },

  async update(req: Request, res: Response): Promise<void> {
    const userId = (req as AuthenticatedRequest).user.userId;
    const project = await projectService.update(Number(req.params.id), userId, req.body);
    res.json(project);
  },

  async remove(req: Request, res: Response): Promise<void> {
    const userId = (req as AuthenticatedRequest).user.userId;
    await projectService.remove(Number(req.params.id), userId);
    res.status(204).send();
  },

  async getChangeLogs(req: Request, res: Response): Promise<void> {
    const userId = (req as AuthenticatedRequest).user.userId;
    const logs = await projectService.getChangeLogs(Number(req.params.id), userId);
    res.json(logs);
  },
};
