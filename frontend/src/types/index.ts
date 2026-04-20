export type ProjectStatus = 'planned' | 'active' | 'completed';

export interface Project {
  id: number;
  name: string;
  description: string | null;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ChangeLog {
  id: number;
  projectId: number;
  fieldName: string;
  oldValue: string | null;
  newValue: string | null;
  changedAt: string;
}

export interface Comment {
  id: number;
  projectId: number;
  content: string;
  createdAt: string;
}

export interface User {
  id: number;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiError {
  error: {
    message: string;
    code: string;
  };
}
