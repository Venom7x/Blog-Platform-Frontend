import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Pencil, Trash2, PlusCircle } from 'lucide-react';
import { postService } from '@/services/postService';
import Badge from '@/components/common/Badge';
import Spinner from '@/components/common/Spinner';
import EmptyState from '@/components/common/EmptyState';
import ErrorState from '@/components/common/ErrorState';
import Pagination from '@/components/common/Pagination';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import Button from '@/components/ui/Button';
import { useConfirm } from '@/hooks/useConfirm';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/utils/formatDate';
import { getErrorMessage } from '@/utils/errorMessage';

export default function MyPosts() {
  const [page, setPage] = useState(0);
  const queryClient = useQueryClient();
  const { confirm, confirmState } = useConfirm();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['my-posts', page],
    queryFn: () => postService.getMyPosts({ page, size: 10 }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => postService.remove(id),
    onSuccess: () => {
      toast.success('Post deleted');
      queryClient.invalidateQueries({ queryKey: ['my-posts'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleDelete = async (id) => {
    const ok = await confirm({ title: 'Delete this post?', message: 'This action cannot be undone.' });
    if (ok) deleteMutation.mutate(id);
  };

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My posts</h1>
        <Link to={ROUTES.EDITOR_NEW} className="btn-primary">
          <PlusCircle className="h-4 w-4" /> New post
        </Link>
      </div>

      {isLoading && <Spinner />}
      {isError && <ErrorState message="Couldn't load your posts." onRetry={refetch} />}
      {!isLoading && !isError && data?.content?.length === 0 && (
        <EmptyState title="You haven't written anything yet" action={<Link to={ROUTES.EDITOR_NEW} className="btn-primary">Write your first post</Link>} />
      )}

      {!isLoading && !isError && data?.content?.length > 0 && (
        <div className="space-y-3">
          {data.content.map((post) => (
            <div key={post.id} className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <Badge variant={post.status === 'PUBLISHED' ? 'published' : 'draft'}>{post.status}</Badge>
                  {post.category && <Badge variant="brand">{post.category.name}</Badge>}
                </div>
                <Link to={ROUTES.POST_DETAILS(post.id)} className="truncate font-semibold hover:text-brand-600">
                  {post.title}
                </Link>
                <p className="text-xs text-gray-400">
                  {formatDate(post.createdAt)} · {post.likeCount} likes · {post.commentCount} comments
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Link to={ROUTES.EDITOR_EDIT(post.id)} className="btn-secondary !px-3 !py-2">
                  <Pencil className="h-4 w-4" />
                </Link>
                <Button variant="danger" className="!px-3 !py-2" onClick={() => handleDelete(post.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          <Pagination pageNumber={data.pageNumber} totalPages={data.totalPages} onPageChange={setPage} />
        </div>
      )}

      <ConfirmDialog {...confirmState} />
    </div>
  );
}
