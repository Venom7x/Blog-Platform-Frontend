import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services/userService';
import { postService } from '@/services/postService';
import Avatar from '@/components/common/Avatar';
import BlogCard from '@/components/blog/BlogCard';
import { BlogCardSkeletonGrid } from '@/components/common/SkeletonLoader';
import ErrorState from '@/components/common/ErrorState';
import EmptyState from '@/components/common/EmptyState';
import Spinner from '@/components/common/Spinner';

export default function AuthorProfile() {
  const { username } = useParams();

  const { data: author, isLoading: authorLoading, isError, refetch } = useQuery({
    queryKey: ['author', username],
    queryFn: () => userService.getPublicProfile(username),
  });

  const { data: postsData, isLoading: postsLoading } = useQuery({
    queryKey: ['author-posts', username],
    queryFn: () => postService.getPublishedPosts({ title: undefined, size: 20 }),
    // Note: backend does not expose a "posts by username" endpoint, only "posts by authenticated user (me)".
    // As a pragmatic workaround we fetch the public feed and filter client-side by author username below.
  });

  if (authorLoading) return <Spinner />;
  if (isError || !author) return <ErrorState message="Author not found." onRetry={refetch} />;

  const authorPosts = (postsData?.content || []).filter((p) => p.author?.username === username);

  return (
    <div className="container-page py-10">
      <div className="card mb-10 flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
        <Avatar name={author.fullName || author.username} src={author.avatarUrl} size="xl" />
        <div>
          <h1 className="text-2xl font-bold">{author.fullName || author.username}</h1>
          <p className="text-gray-500">@{author.username}</p>
          {author.bio && <p className="mt-2 max-w-xl text-sm text-gray-600 dark:text-gray-300">{author.bio}</p>}
        </div>
      </div>

      <h2 className="mb-5 text-xl font-bold">Published articles</h2>
      {postsLoading && <BlogCardSkeletonGrid count={3} />}
      {!postsLoading && authorPosts.length === 0 && (
        <EmptyState title="No published articles yet" message={`${author.username} hasn't published anything yet.`} />
      )}
      {!postsLoading && authorPosts.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authorPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
