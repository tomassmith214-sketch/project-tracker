import { forbidden, notFound } from '../../errors';
import { diffFields } from '../../utils/diffFields';

import { projectRepository } from './project.repository';
import { CreateProjectInput, UpdateProjectInput } from './project.schema';

const EDITABLE_FIELDS = ['name', 'description', 'status'] as const;

/** Throws 403 if project status is completed */
function assertEditable(status: string): void {
  if (status === 'completed') {
    throw forbidden('Completed projects cannot be edited');
  }
}

export const projectService = {
  async getAll(userId: number) {
    return projectRepository.findAllByUser(userId);
  },

  async getById(id: number, userId: number) {
    const project = await projectRepository.findByIdForUser(id, userId);
    if (!project) throw notFound('Project');
    return project;
  },

  async create(userId: number, data: CreateProjectInput) {
    return projectRepository.createForUser(userId, data);
  },

  async update(id: number, userId: number, data: UpdateProjectInput) {
    const project = await projectRepository.findByIdForUser(id, userId);
    if (!project) throw notFound('Project');

    assertEditable(project.status);

    const changes = diffFields(
      project as unknown as Record<string, unknown>,
      data as Record<string, unknown>,
      EDITABLE_FIELDS as unknown as string[],
    );

    if (changes.length === 0) {
      return project;
    }

    const [updated] = await projectRepository.updateWithLog(id, data, changes);
    return updated;
  },

  async remove(id: number, userId: number) {
    const project = await projectRepository.findByIdForUser(id, userId);
    if (!project) throw notFound('Project');
    await projectRepository.delete(id);
  },

  async getChangeLogs(id: number, userId: number) {
    const project = await projectRepository.findByIdForUser(id, userId);
    if (!project) throw notFound('Project');
    return projectRepository.findChangeLogs(id);
  },
};
