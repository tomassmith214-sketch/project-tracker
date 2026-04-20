import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

import { Spinner } from '../../../components/Spinner';
import { formatDate } from '../../../lib/formatDate';

import { useAddComment, useComments, useDeleteComment } from '../hooks/useComments';

interface CommentsBlockProps {
  projectId: number;
}

export function CommentsBlock({ projectId }: CommentsBlockProps) {
  const [content, setContent] = useState('');
  const { data: comments, isLoading } = useComments(projectId);
  const { mutateAsync: addComment, isPending: isAdding } = useAddComment(projectId);
  const { mutate: deleteComment, isPending: isDeleting } = useDeleteComment(projectId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;
    await addComment(trimmed);
    setContent('');
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a comment..."
          maxLength={5000}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={isAdding || !content.trim()}
          className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
        >
          {isAdding ? <Spinner size="sm" /> : 'Post'}
        </button>
      </form>

      {isLoading ? (
        <div className="flex justify-center py-6">
          <Spinner />
        </div>
      ) : comments && comments.length === 0 ? (
        <p className="py-4 text-sm text-gray-400">No comments yet. Be the first!</p>
      ) : (
        <ul className="space-y-3">
          <AnimatePresence initial={false}>
            {comments?.map((comment) => (
              <motion.li
                key={comment.id}
                layout
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="flex-1 text-sm text-gray-800">{comment.content}</p>
                  <button
                    onClick={() => deleteComment(comment.id)}
                    disabled={isDeleting}
                    className="shrink-0 text-xs text-gray-400 transition-colors hover:text-red-500"
                  >
                    ✕
                  </button>
                </div>
                <span className="mt-1 block text-xs text-gray-400">{formatDate(comment.createdAt)}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
