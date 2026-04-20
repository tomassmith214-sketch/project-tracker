import { prisma } from '../../lib/prisma';

import { CreateCommentInput } from './comment.schema';

export const commentRepository = {
  findByProjectId(projectId: number) {
    return prisma.projectComment.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    });
  },

  create(projectId: number, data: CreateCommentInput) {
    return prisma.projectComment.create({
      data: { projectId, content: data.content },
    });
  },

  findById(id: number) {
    return prisma.projectComment.findUnique({ where: { id } });
  },

  delete(id: number) {
    return prisma.projectComment.delete({ where: { id } });
  },
};
