import { useNavigate } from 'react-router-dom';

import { ProjectForm } from '../components/ProjectForm';
import type { ProjectFormValues } from '../components/ProjectForm';
import { useCreateProject } from '../hooks/useProjects';

export function ProjectCreatePage() {
  const navigate = useNavigate();
  const { mutateAsync: createProject, isPending } = useCreateProject();

  const handleSubmit = async (data: ProjectFormValues) => {
    const project = await createProject(data);
    navigate(`/projects/${project.id}`);
  };

  return (
    <div className="max-w-lg">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">New Project</h1>
        <p className="mt-1 text-sm text-gray-500">Fill in the details to create a new project.</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <ProjectForm onSubmit={handleSubmit} isLoading={isPending} submitLabel="Create Project" />
      </div>
    </div>
  );
}
