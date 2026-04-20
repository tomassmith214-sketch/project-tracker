import { ChangeLogEntry } from '../../types';
import { prisma } from '../../lib/prisma';

import { CreateProjectInput, UpdateProjectInput } from './project.schema';

export const projectRepository = {
  findAllByUser(userId: number) {
    return prisma.project.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  },

  findByIdForUser(id: number, userId: number) {
    return prisma.project.findFirst({ where: { id, userId } });
  },

  createForUser(userId: number, data: CreateProjectInput) {
    return prisma.project.create({ data: { ...data, userId } });
  },

  /**
   * Updates project and atomically creates change log entries in a single transaction.
   * If transaction fails, neither the update nor the logs are persisted.
   */
  async updateWithLog(
    id: number,
    data: UpdateProjectInput,
    changes: ChangeLogEntry[],
  ) {
    return prisma.$transaction([
      prisma.project.update({ where: { id }, data }),
      prisma.projectChangeLog.createMany({
        data: changes.map((c) => ({
          projectId: id,
          fieldName: c.fieldName,
          oldValue: c.oldValue,
          newValue: c.newValue,
        })),
      }),
    ]);
  },

  delete(id: number) {
    return prisma.project.delete({ where: { id } });
  },

  findChangeLogs(projectId: number) {
    return prisma.projectChangeLog.findMany({
      where: { projectId },
      orderBy: { changedAt: 'desc' },
    });
  },
};
