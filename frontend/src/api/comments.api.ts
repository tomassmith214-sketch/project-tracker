import type { Comment } from '../types';

import { apiClient } from './client';

export const commentsApi = {
  getByProject: (projectId: number) =>
    apiClient.get<Comment[]>(`/projects/${projectId}/comments`).then((r) => r.data),

  create: (projectId: number, content: string) =>
    apiClient.post<Comment>(`/projects/${projectId}/comments`, { content }).then((r) => r.data),

  delete: (projectId: number, commentId: number) =>
    apiClient.delete(`/projects/${projectId}/comments/${commentId}`).then((r) => r.data),
};
