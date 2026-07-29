import BlogCard from '@/components/blog/BlogCard';
import { BlogCardSkeletonGrid } from '@/components/common/SkeletonLoader';
import { useQuery } from '@tanstack/react-query';
import { postService } from '@/services/postService';

export default function RelatedPosts({ categoryId, excludePostId }) {
  const { data, isLoading } = useQuery({
    queryKey: ['related-posts', categoryId],
    queryFn: () => postService.getPublishedPosts({ categoryId, size: 4, sortBy: 'createdAt', direction: 'desc' }),
    enabled: Boolean(categoryId),
  });

  const related = (data?.content || []).filter((p) => p.id !== excludePostId).slice(0, 3);

  if (!categoryId || (!isLoading && related.length === 0)) return null;

  return (
    <section className="mt-16">
      <h2 className="mb-6 text-xl font-bold">Related articles</h2>
      {isLoading ? (
        <BlogCardSkeletonGrid count={3} />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
