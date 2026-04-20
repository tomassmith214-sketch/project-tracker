import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import { EmptyState } from '../../../components/EmptyState';
import { ErrorMessage } from '../../../components/ErrorMessage';
import { Spinner } from '../../../components/Spinner';

import { ProjectCard } from '../components/ProjectCard';
import { useDeleteProject, useProjects } from '../hooks/useProjects';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export function ProjectsListPage() {
  const { data: projects, isLoading, isError, error } = useProjects();
  const { mutate: deleteProject, isPending: isDeleting } = useDeleteProject();

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return <ErrorMessage message={(error as Error).message ?? 'Failed to load projects'} />;
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mb-6 flex items-center justify-between"
      >
        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        <Link
          to="/projects/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          + New Project
        </Link>
      </motion.div>

      {projects && projects.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Create your first project to start tracking changes and progress."
          action={
            <Link
              to="/projects/new"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Create project
            </Link>
          }
        />
      ) : (
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {projects?.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <ProjectCard project={project} onDelete={(id) => deleteProject(id)} isDeleting={isDeleting} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
