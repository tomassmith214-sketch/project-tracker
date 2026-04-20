export type ProjectStatus = 'planned' | 'active' | 'completed';

export interface CreateProjectDto {
  name: string;
  description?: string;
  status?: ProjectStatus;
}

export interface UpdateProjectDto {
  name?: string;
  description?: string;
  status?: ProjectStatus;
}

export interface ChangeLogEntry {
  fieldName: string;
  oldValue: string | null;
  newValue: string | null;
}
