import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { postService } from '@/services/postService';
import { categoryService } from '@/services/categoryService';
import FeaturedCard from '@/components/blog/FeaturedCard';
import BlogCard from '@/components/blog/BlogCard';
import CategoryCard from '@/components/blog/CategoryCard';
import { BlogCardSkeletonGrid } from '@/components/common/SkeletonLoader';
import ErrorState from '@/components/common/ErrorState';
import EmptyState from '@/components/common/EmptyState';
import Pagination from '@/components/common/Pagination';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { DEFAULT_PAGE_SIZE, APP_NAME } from '@/constants';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const [page, setPage] = useState(0);

  const {
    data: postsData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['posts', 'home', page],
    queryFn: () =>
      postService.getPublishedPosts({ page, size: DEFAULT_PAGE_SIZE, sortBy: 'createdAt', direction: 'desc' }),
  });

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
  });

  const posts = postsData?.content || [];
  const featured = page === 0 ? posts[0] : null;
  const rest = page === 0 ? posts.slice(1) : posts;

  return (
    <div className="container-page py-10">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-12 text-center"
      >
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Ideas worth <span className="text-brand-600 dark:text-brand-400">sharing</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-gray-500 dark:text-gray-400">
          {APP_NAME} is where developers read, write, and connect over the ideas that matter most.
        </p>
      </motion.section>

      {isLoading && <BlogCardSkeletonGrid count={7} />}
      {isError && <ErrorState message="Couldn't load posts right now." onRetry={refetch} />}

      {!isLoading && !isError && posts.length === 0 && (
        <EmptyState title="No published posts yet" message="Be the first to publish something great." />
      )}

      {!isLoading && !isError && posts.length > 0 && (
        <>
          {featured && (
            <div className="mb-12">
              <FeaturedCard post={featured} />
            </div>
          )}

          {categories && categories.length > 0 && (
            <section className="mb-14">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold">Browse by category</h2>
                <Link to={ROUTES.CATEGORIES} className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
                  View all <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {categories.slice(0, 4).map((cat) => (
                  <CategoryCard key={cat.id} category={cat} />
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="mb-5 text-xl font-bold">Latest articles</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
            <Pagination pageNumber={postsData.pageNumber} totalPages={postsData.totalPages} onPageChange={setPage} />
          </section>
        </>
      )}
    </div>
  );
}
