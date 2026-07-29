import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Trash2, Eye } from 'lucide-react';
import { postService } from '@/services/postService';
import { adminService } from '@/services/adminService';
import Badge from '@/components/common/Badge';
import Spinner from '@/components/common/Spinner';
import ErrorState from '@/components/common/ErrorState';
import Pagination from '@/components/common/Pagination';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import Button from '@/components/ui/Button';
import SearchBar from '@/components/common/SearchBar';
import { useConfirm } from '@/hooks/useConfirm';
import { useDebounce } from '@/hooks/useDebounce';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/utils/formatDate';
import { getErrorMessage } from '@/utils/errorMessage';

export default function PostsManagement() {
  const [page, setPage] = useState(0);
  const [title, setTitle] = useState('');
  const debouncedTitle = useDebounce(title, 400);
  const queryClient = useQueryClient();
  const { confirm, confirmState } = useConfirm();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin-posts', debouncedTitle, page],
    queryFn: () => postService.getPublishedPosts({ title: debouncedTitle || undefined, page, size: 10 }),
  });

  const deleteMutation = useMutation({
    mutationFn: (postId) => adminService.deleteAnyPost(postId),
    onSuccess: () => {
      toast.success('Post deleted');
      queryClient.invalidateQueries({ queryKey: ['admin-posts'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleDelete = async (post) => {
    const ok = await confirm({ title: `Delete "${post.title}"?`, message: 'This action cannot be undone.' });
    if (ok) deleteMutation.mutate(post.id);
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Posts</h1>

      <div className="mb-6 max-w-sm">
        <SearchBar value={title} onChange={setTitle} placeholder="Search posts by title..." />
      </div>

      {isLoading && <Spinner />}
      {isError && <ErrorState message="Couldn't load posts." onRetry={refetch} />}

      {!isLoading && !isError && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 text-left text-gray-500 dark:border-gray-800">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Author</th>
                <th className="p-4">Category</th>
                <th className="p-4">Published</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.content.map((post) => (
                <tr key={post.id} className="border-b border-gray-50 last:border-0 dark:border-gray-800/60">
                  <td className="max-w-xs truncate p-4 font-medium">{post.title}</td>
                  <td className="p-4">{post.author?.username}</td>
                  <td className="p-4">{post.category && <Badge variant="brand">{post.category.name}</Badge>}</td>
                  <td className="p-4 text-xs text-gray-400">{formatDate(post.createdAt)}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <Link to={ROUTES.POST_DETAILS(post.id)} className="rounded-full p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800">
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Button variant="ghost" className="!px-2 !py-1.5 text-red-500" onClick={() => handleDelete(post)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data && <Pagination pageNumber={data.pageNumber} totalPages={data.totalPages} onPageChange={setPage} />}
      <ConfirmDialog {...confirmState} />
    </div>
  );
}
