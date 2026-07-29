import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Clock, Eye, Pencil, Trash2 } from 'lucide-react';
import { postService } from '@/services/postService';
import Avatar from '@/components/common/Avatar';
import Badge from '@/components/common/Badge';
import Spinner from '@/components/common/Spinner';
import ErrorState from '@/components/common/ErrorState';
import LikeButton from '@/components/blog/LikeButton';
import ShareButtons from '@/components/blog/ShareButtons';
import RelatedPosts from '@/components/blog/RelatedPosts';
import CommentList from '@/components/comment/CommentList';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { useConfirm } from '@/hooks/useConfirm';
import { useAuth } from '@/hooks/useAuth';
import { formatDate } from '@/utils/formatDate';
import { estimateReadingTime } from '@/utils/readingTime';
import { ROUTES } from '@/constants/routes';
import { getErrorMessage } from '@/utils/errorMessage';

export default function BlogDetails() {
  const { id } = useParams();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { confirm, confirmState } = useConfirm();

  const { data: post, isLoading, isError, refetch } = useQuery({
    queryKey: ['post', id],
    queryFn: () => postService.getById(id),
  });

  const deleteMutation = useMutation({
    mutationFn: () => postService.remove(id),
    onSuccess: () => {
      toast.success('Post deleted');
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      navigate(ROUTES.HOME);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  if (isLoading) return <Spinner />;
  if (isError || !post) return <ErrorState message="This post could not be found." onRetry={refetch} />;

  const canModify = user?.username === post.author?.username || isAdmin;

  const handleDelete = async () => {
    const ok = await confirm({ title: 'Delete this post?', message: 'This action cannot be undone.' });
    if (ok) deleteMutation.mutate();
  };

  return (
    <article className="container-page max-w-3xl py-10">
      {post.coverImageUrl && (
        <img src={post.coverImageUrl} alt={post.title} className="mb-8 h-72 w-full rounded-3xl object-cover sm:h-96" />
      )}

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {post.category && <Badge variant="brand">{post.category.name}</Badge>}
        <Badge variant={post.status === 'PUBLISHED' ? 'published' : 'draft'}>{post.status}</Badge>
      </div>

      <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{post.title}</h1>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-6 dark:border-gray-800">
        <button onClick={() => navigate(ROUTES.AUTHOR_PROFILE(post.author?.username))} className="flex items-center gap-3">
          <Avatar name={post.author?.fullName || post.author?.username} src={post.author?.avatarUrl} size="md" />
          <div className="text-left text-sm">
            <p className="font-semibold">{post.author?.fullName || post.author?.username}</p>
            <p className="text-gray-400">{formatDate(post.createdAt)}</p>
          </div>
        </button>

        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {estimateReadingTime(post.content)}</span>
          <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {post.viewCount} views</span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LikeButton postId={post.id} initialLiked={post.likedByCurrentUser} initialCount={post.likeCount} size="lg" />
          <ShareButtons url={window.location.href} title={post.title} />
        </div>

        {canModify && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate(ROUTES.EDITOR_EDIT(post.id))}
              className="flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
            >
              <Pencil className="h-3.5 w-3.5" /> Edit
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-sm font-medium text-red-500 hover:bg-red-100 dark:bg-red-950/30"
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          </div>
        )}
      </div>

      <div
        className="prose prose-slate mt-10 max-w-none whitespace-pre-wrap leading-relaxed dark:prose-invert"
      >
        {post.content}
      </div>

      <RelatedPosts categoryId={post.category?.id} excludePostId={post.id} />
      <CommentList postId={post.id} />

      <ConfirmDialog {...confirmState} />
    </article>
  );
}
