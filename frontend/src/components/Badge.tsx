import type { ProjectStatus } from '../types';

const statusStyles: Record<ProjectStatus, string> = {
  planned: 'bg-gray-100 text-gray-700',
  active: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
};

const statusDot: Record<ProjectStatus, string> = {
  planned: 'bg-gray-400',
  active: 'bg-blue-500',
  completed: 'bg-green-500',
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${statusDot[status]}`} />
      {status}
    </span>
  );
}
