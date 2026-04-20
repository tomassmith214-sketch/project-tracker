import { notFound } from '../../errors';

import { projectRepository } from '../projects/project.repository';

import { commentRepository } from './comment.repository';
import { CreateCommentInput } from './comment.schema';

export const commentService = {
  /**
   * Get all comments for a project.
   * Verifies project exists first (returns 404 if not).
   * NOTE: Comments are allowed even on completed projects.
   */
  async getByProjectId(projectId: number, userId: number) {
    const project = await projectRepository.findByIdForUser(projectId, userId);
    if (!project) throw notFound('Project');
    return commentRepository.findByProjectId(projectId);
  },

  /**
   * Add a comment to a project.
   * Verifies project exists. Completed projects CAN receive comments.
   */
  async create(projectId: number, userId: number, data: CreateCommentInput) {
    const project = await projectRepository.findByIdForUser(projectId, userId);
    if (!project) throw notFound('Project');
    return commentRepository.create(projectId, data);
  },

  /**
   * Delete a comment by id.
   * Returns 404 if comment does not exist.
   */
  async remove(commentId: number) {
    const comment = await commentRepository.findById(commentId);
    if (!comment) throw notFound('Comment');
    await commentRepository.delete(commentId);
  },
};
