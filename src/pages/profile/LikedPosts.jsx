import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { postService } from '@/services/postService';
import BlogCard from '@/components/blog/BlogCard';
import { BlogCardSkeletonGrid } from '@/components/common/SkeletonLoader';
import EmptyState from '@/components/common/EmptyState';
import ErrorState from '@/components/common/ErrorState';
import Pagination from '@/components/common/Pagination';
import { Heart } from 'lucide-react';

/**
 * NOTE ON BACKEND LIMITATION:
 * The Spring Boot API doesn't expose a dedicated "posts liked by me" endpoint —
 * only a toggle-like action per post. As a pragmatic workaround, this page pages
 * through the public feed and filters by `likedByCurrentUser` (returned per-post
 * by the API when authenticated). For large catalogs this is less efficient than
 * a real backend query and won't be exhaustive beyond the pages fetched — consider
 * adding a `GET /users/me/likes` endpoint server-side for a proper implementation.
 */
export default function LikedPosts() {
  const [page, setPage] = useState(0);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['liked-posts', page],
    queryFn: () => postService.getPublishedPosts({ page, size: 30, sortBy: 'createdAt', direction: 'desc' }),
  });

  const likedPosts = (data?.content || []).filter((p) => p.likedByCurrentUser);

  return (
    <div className="container-page py-10">
      <h1 className="mb-2 text-2xl font-bold">Liked posts</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">
        Showing liked posts from the {data?.totalElements ?? '...'} most recent published articles.
      </p>

      {isLoading && <BlogCardSkeletonGrid count={6} />}
      {isError && <ErrorState message="Couldn't load posts." onRetry={refetch} />}
      {!isLoading && !isError && likedPosts.length === 0 && (
        <EmptyState icon={Heart} title="No liked posts on this page" message="Like some articles, or check another page." />
      )}
      {!isLoading && !isError && likedPosts.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {likedPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
      {data && <Pagination pageNumber={data.pageNumber} totalPages={data.totalPages} onPageChange={setPage} />}
    </div>
  );
}
