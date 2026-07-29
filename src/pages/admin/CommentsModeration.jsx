import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Trash2, MessageSquare } from 'lucide-react';
import { postService } from '@/services/postService';
import { commentService } from '@/services/commentService';
import { adminService } from '@/services/adminService';
import SearchBar from '@/components/common/SearchBar';
import Spinner from '@/components/common/Spinner';
import EmptyState from '@/components/common/EmptyState';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import Avatar from '@/components/common/Avatar';
import Button from '@/components/ui/Button';
import { useConfirm } from '@/hooks/useConfirm';
import { useDebounce } from '@/hooks/useDebounce';
import { formatRelativeDate } from '@/utils/formatDate';
import { getErrorMessage } from '@/utils/errorMessage';

/**
 * NOTE ON BACKEND LIMITATION:
 * The API has no "list all comments across the platform" endpoint — only
 * per-post comment listing plus an admin delete-by-id action. So this page
 * lets an admin pick a post first, then moderates that post's comments.
 * A proper global moderation queue would need a new backend endpoint
 * (e.g. GET /admin/comments) to page through all comments platform-wide.
 */
export default function CommentsModeration() {
  const [postSearch, setPostSearch] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const debouncedSearch = useDebounce(postSearch, 400);
  const queryClient = useQueryClient();
  const { confirm, confirmState } = useConfirm();

  const { data: postsData, isLoading: postsLoading } = useQuery({
    queryKey: ['admin-comment-post-search', debouncedSearch],
    queryFn: () => postService.getPublishedPosts({ title: debouncedSearch || undefined, size: 6 }),
    enabled: !selectedPost,
  });

  const { data: commentsData, isLoading: commentsLoading } = useQuery({
    queryKey: ['admin-post-comments', selectedPost?.id],
    queryFn: () => commentService.getForPost(selectedPost.id, { size: 50 }),
    enabled: Boolean(selectedPost),
  });

  const deleteMutation = useMutation({
    mutationFn: (commentId) => adminService.deleteAnyComment(commentId),
    onSuccess: () => {
      toast.success('Comment deleted');
      queryClient.invalidateQueries({ queryKey: ['admin-post-comments', selectedPost?.id] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleDelete = async (comment) => {
    const ok = await confirm({ title: 'Delete this comment?', message: 'This action cannot be undone.' });
    if (ok) deleteMutation.mutate(comment.id);
  };

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Comments moderation</h1>
      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        Select a post below to view and moderate its comments.
      </p>

      {!selectedPost ? (
        <div>
          <div className="mb-6 max-w-sm">
            <SearchBar value={postSearch} onChange={setPostSearch} placeholder="Search posts by title..." />
          </div>
          {postsLoading && <Spinner />}
          {!postsLoading && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {postsData?.content?.map((post) => (
                <button
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="card flex items-center justify-between p-4 text-left hover:-translate-y-0.5 hover:shadow-md transition"
                >
                  <span className="truncate font-medium">{post.title}</span>
                  <span className="ml-2 flex shrink-0 items-center gap-1 text-xs text-gray-400">
                    <MessageSquare className="h-3.5 w-3.5" /> {post.commentCount}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          <button onClick={() => setSelectedPost(null)} className="mb-4 text-sm font-medium text-brand-600 hover:underline">
            ← Choose a different post
          </button>
          <div className="card mb-6 p-4">
            <p className="text-xs uppercase tracking-wide text-gray-400">Moderating comments for</p>
            <p className="font-semibold">{selectedPost.title}</p>
          </div>

          {commentsLoading && <Spinner />}
          {!commentsLoading && commentsData?.content?.length === 0 && (
            <EmptyState icon={MessageSquare} title="No comments on this post" />
          )}
          {!commentsLoading && commentsData?.content?.length > 0 && (
            <div className="space-y-3">
              {commentsData.content.map((comment) => (
                <div key={comment.id} className="card flex items-start justify-between gap-4 p-4">
                  <div className="flex items-start gap-3">
                    <Avatar name={comment.author?.fullName || comment.author?.username} src={comment.author?.avatarUrl} size="sm" />
                    <div>
                      <p className="text-sm font-medium">
                        {comment.author?.username} <span className="font-normal text-gray-400">· {formatRelativeDate(comment.createdAt)}</span>
                      </p>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{comment.content}</p>
                    </div>
                  </div>
                  <Button variant="ghost" className="!px-2 !py-1.5 text-red-500 shrink-0" onClick={() => handleDelete(comment)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <ConfirmDialog {...confirmState} />
    </div>
  );
}
