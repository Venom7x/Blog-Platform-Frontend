import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { commentService } from '@/services/commentService';
import CommentForm from '@/components/comment/CommentForm';
import CommentItem from '@/components/comment/CommentItem';
import Spinner from '@/components/common/Spinner';
import EmptyState from '@/components/common/EmptyState';
import Pagination from '@/components/common/Pagination';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { getErrorMessage } from '@/utils/errorMessage';
import { MessageCircle } from 'lucide-react';

export default function CommentList({ postId }) {
  const [page, setPage] = useState(0);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['comments', postId, page],
    queryFn: () => commentService.getForPost(postId, { page, size: 10 }),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['comments', postId] });

  const addMutation = useMutation({
    mutationFn: (content) => commentService.add(postId, content),
    onSuccess: () => {
      toast.success('Comment added');
      invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const updateMutation = useMutation({
    mutationFn: ({ commentId, content }) => commentService.update(commentId, content),
    onSuccess: () => {
      toast.success('Comment updated');
      invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const deleteMutation = useMutation({
    mutationFn: (commentId) => commentService.remove(commentId),
    onSuccess: () => {
      toast.success('Comment deleted');
      invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleAdd = (content) => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
      return Promise.resolve();
    }
    return addMutation.mutateAsync(content);
  };

  return (
    <section className="mt-14">
      <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
        <MessageCircle className="h-5 w-5" /> Comments {data && `(${data.totalElements})`}
      </h2>

      <div className="mb-8">
        <CommentForm onSubmit={handleAdd} isSubmitting={addMutation.isPending} />
      </div>

      {isLoading ? (
        <Spinner />
      ) : data?.content?.length ? (
        <div className="space-y-5">
          {data.content.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              isUpdating={updateMutation.isPending}
              isDeleting={deleteMutation.isPending}
              onUpdate={(id, content) => updateMutation.mutateAsync({ commentId: id, content })}
              onDelete={(id) => deleteMutation.mutate(id)}
            />
          ))}
          <Pagination pageNumber={data.pageNumber} totalPages={data.totalPages} onPageChange={setPage} />
        </div>
      ) : (
        <EmptyState icon={MessageCircle} title="No comments yet" message="Be the first to share your thoughts." />
      )}
    </section>
  );
}
