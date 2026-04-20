import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { commentsApi } from '../../../api';

export const COMMENT_KEYS = {
  byProject: (projectId: number) => ['comments', projectId] as const,
};

export function useComments(projectId: number) {
  return useQuery({
    queryKey: COMMENT_KEYS.byProject(projectId),
    queryFn: () => commentsApi.getByProject(projectId),
    enabled: !!projectId,
  });
}

export function useAddComment(projectId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (content: string) => commentsApi.create(projectId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMMENT_KEYS.byProject(projectId) });
      toast.success('Comment added');
    },
    onError: () => toast.error('Failed to add comment'),
  });
}

export function useDeleteComment(projectId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (commentId: number) => commentsApi.delete(projectId, commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMMENT_KEYS.byProject(projectId) });
      toast.success('Comment deleted');
    },
    onError: () => toast.error('Failed to delete comment'),
  });
}
