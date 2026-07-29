import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '@/services/categoryService';
import { postService } from '@/services/postService';
import BlogCard from '@/components/blog/BlogCard';
import { BlogCardSkeletonGrid } from '@/components/common/SkeletonLoader';
import ErrorState from '@/components/common/ErrorState';
import EmptyState from '@/components/common/EmptyState';
import Pagination from '@/components/common/Pagination';
import { DEFAULT_PAGE_SIZE } from '@/constants';

export default function CategoryDetails() {
  const { id } = useParams();
  const [page, setPage] = useState(0);

  const { data: category, isLoading: categoryLoading, isError, refetch } = useQuery({
    queryKey: ['category', id],
    queryFn: () => categoryService.getById(id),
  });

  const { data: postsData, isLoading: postsLoading } = useQuery({
    queryKey: ['posts', 'category', id, page],
    queryFn: () => postService.getPublishedPosts({ categoryId: id, page, size: DEFAULT_PAGE_SIZE }),
  });

  if (categoryLoading) return <BlogCardSkeletonGrid count={6} />;
  if (isError || !category) return <ErrorState message="Category not found." onRetry={refetch} />;

  return (
    <div className="container-page py-10">
      <h1 className="mb-2 text-3xl font-extrabold">{category.name}</h1>
      {category.description && <p className="mb-8 text-gray-500 dark:text-gray-400">{category.description}</p>}

      {postsLoading && <BlogCardSkeletonGrid count={6} />}
      {!postsLoading && postsData?.content?.length === 0 && (
        <EmptyState title="No posts in this category yet" />
      )}
      {!postsLoading && postsData?.content?.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {postsData.content.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination pageNumber={postsData.pageNumber} totalPages={postsData.totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
