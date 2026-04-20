import { Link } from 'react-router-dom';

import { StatusBadge } from '../../../components/Badge';
import { formatDate } from '../../../lib/formatDate';
import type { Project } from '../../../types';

interface ProjectCardProps {
  project: Project;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export function ProjectCard({ project, onDelete, isDeleting }: ProjectCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <Link
            to={`/projects/${project.id}`}
            className="line-clamp-1 text-base font-semibold text-gray-900 transition-colors hover:text-blue-600"
          >
            {project.name}
          </Link>
          {project.description && <p className="mt-1 line-clamp-2 text-sm text-gray-500">{project.description}</p>}
        </div>
        <StatusBadge status={project.status} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-gray-400">Updated {formatDate(project.updatedAt)}</span>
        <div className="flex items-center gap-2">
          <Link to={`/projects/${project.id}`} className="text-xs text-blue-600 hover:underline">
            View →
          </Link>
          <button
            onClick={() => {
              if (window.confirm(`Delete "${project.name}"?`)) onDelete(project.id);
            }}
            disabled={isDeleting}
            className="text-xs text-red-500 transition-colors hover:text-red-700 disabled:opacity-40"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
