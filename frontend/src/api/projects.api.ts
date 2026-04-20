import type { ChangeLog, Project } from '../types';

import { apiClient } from './client';

export interface CreateProjectData {
  name: string;
  description?: string;
  status?: 'planned' | 'active' | 'completed';
}

export interface UpdateProjectData {
  name?: string;
  description?: string;
  status?: 'planned' | 'active' | 'completed';
}

export const projectsApi = {
  getAll: () => apiClient.get<Project[]>('/projects').then((r) => r.data),

  getById: (id: number) => apiClient.get<Project>(`/projects/${id}`).then((r) => r.data),

  create: (data: CreateProjectData) => apiClient.post<Project>('/projects', data).then((r) => r.data),

  update: (id: number, data: UpdateProjectData) =>
    apiClient.patch<Project>(`/projects/${id}`, data).then((r) => r.data),

  remove: (id: number) => apiClient.delete(`/projects/${id}`).then((r) => r.data),

  getHistory: (id: number) => apiClient.get<ChangeLog[]>(`/projects/${id}/history`).then((r) => r.data),
};
