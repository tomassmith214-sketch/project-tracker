import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import { ErrorMessage } from '../../../components/ErrorMessage';
import { StatusBadge } from '../../../components/Badge';
import { Spinner } from '../../../components/Spinner';
import { CommentsBlock } from '../../comments/components/CommentsBlock';

import { HistoryTimeline } from '../components/HistoryTimeline';
import { ProjectForm } from '../components/ProjectForm';
import type { ProjectFormValues } from '../components/ProjectForm';
import { useDeleteProject, useProject, useProjectHistory, useUpdateProject } from '../hooks/useProjects';

type Tab = 'details' | 'history' | 'comments';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const projectId = Number(id);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('details');
  const [isEditing, setIsEditing] = useState(false);

  const { data: project, isLoading, isError } = useProject(projectId);
  const { data: history = [] } = useProjectHistory(projectId);
  const { mutateAsync: updateProject, isPending: isUpdating } = useUpdateProject(projectId);
  const { mutate: deleteProject, isPending: isDeleting } = useDeleteProject();

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError || !project) {
    return <ErrorMessage message="Project not found" />;
  }

  const isCompleted = project.status === 'completed';

  const handleUpdate = async (data: ProjectFormValues) => {
    await updateProject(data);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${project.name}"?`)) {
      deleteProject(projectId, {
        onSuccess: () => navigate('/projects'),
      });
    }
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: 'details', label: 'Details' },
    { key: 'history', label: `History (${history.length})` },
    { key: 'comments', label: 'Comments' },
  ];

  return (
    <div className="max-w-2xl">
      <nav className="mb-4 text-sm text-gray-400">
        <Link to="/projects" className="transition-colors hover:text-blue-600">
          Projects
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{project.name}</span>
      </nav>

      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="truncate text-2xl font-bold text-gray-900">{project.name}</h1>
            <StatusBadge status={project.status} />
          </div>
          {project.description && <p className="mt-1 text-sm text-gray-500">{project.description}</p>}
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
          {!isCompleted && !isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              Edit
            </button>
          )}
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="mb-6 border-b border-gray-200">
        <nav className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'details' && (
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              {isEditing ? (
                <>
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-gray-700">Edit Project</h2>
                    <button onClick={() => setIsEditing(false)} className="text-xs text-gray-400 hover:text-gray-600">
                      Cancel
                    </button>
                  </div>
                  <ProjectForm
                    defaultValues={{
                      name: project.name,
                      description: project.description ?? undefined,
                      status: project.status,
                    }}
                    onSubmit={handleUpdate}
                    isLoading={isUpdating}
                    submitLabel="Save Changes"
                  />
                </>
              ) : (
                <dl className="space-y-4">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-gray-400">Name</dt>
                    <dd className="mt-1 text-sm text-gray-900">{project.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-gray-400">Description</dt>
                    <dd className="mt-1 text-sm text-gray-900">{project.description ?? '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-gray-400">Status</dt>
                    <dd className="mt-1">
                      <StatusBadge status={project.status} />
                    </dd>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-2">
                    <div>
                      <dt className="text-xs text-gray-400">Created</dt>
                      <dd className="mt-0.5 text-xs text-gray-600">{new Date(project.createdAt).toLocaleDateString()}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-gray-400">Last updated</dt>
                      <dd className="mt-0.5 text-xs text-gray-600">{new Date(project.updatedAt).toLocaleDateString()}</dd>
                    </div>
                  </div>
                  {isCompleted && (
                    <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                      This project is completed and cannot be edited.
                    </div>
                  )}
                </dl>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div>
              <h2 className="mb-4 text-sm font-semibold text-gray-700">Change History</h2>
              <HistoryTimeline logs={history} />
            </div>
          )}

          {activeTab === 'comments' && (
            <div>
              <h2 className="mb-4 text-sm font-semibold text-gray-700">Comments</h2>
              <CommentsBlock projectId={projectId} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
