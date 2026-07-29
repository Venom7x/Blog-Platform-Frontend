import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { postService } from '@/services/postService';
import { categoryService } from '@/services/categoryService';
import BlogCard from '@/components/blog/BlogCard';
import { BlogCardSkeletonGrid } from '@/components/common/SkeletonLoader';
import ErrorState from '@/components/common/ErrorState';
import EmptyState from '@/components/common/EmptyState';
import Pagination from '@/components/common/Pagination';
import SearchBar from '@/components/common/SearchBar';
import Select from '@/components/ui/Select';
import { useDebounce } from '@/hooks/useDebounce';
import { DEFAULT_PAGE_SIZE } from '@/constants';

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [title, setTitle] = useState(searchParams.get('title') || '');
  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') || '');
  const [sort, setSort] = useState('createdAt,desc');
  const [page, setPage] = useState(0);

  const debouncedTitle = useDebounce(title, 400);
  const [sortBy, direction] = sort.split(',');

  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: () => categoryService.getAll() });

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['posts', 'explore', debouncedTitle, categoryId, sortBy, direction, page],
    queryFn: () =>
      postService.getPublishedPosts({
        title: debouncedTitle || undefined,
        categoryId: categoryId || undefined,
        page,
        size: DEFAULT_PAGE_SIZE,
        sortBy,
        direction,
      }),
  });

  const handleFilterChange = (updates) => {
    setPage(0);
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setSearchParams(next);
  };

  return (
    <div className="container-page py-10">
      <h1 className="mb-2 text-3xl font-extrabold">Explore</h1>
      <p className="mb-8 text-gray-500 dark:text-gray-400">Search, filter and discover articles from the community.</p>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <SearchBar
            value={title}
            onChange={(v) => {
              setTitle(v);
              handleFilterChange({ title: v });
            }}
            placeholder="Search by title..."
          />
        </div>
        <div className="w-full sm:w-56">
          <Select
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value);
              handleFilterChange({ categoryId: e.target.value });
            }}
          >
            <option value="">All categories</option>
            {categories?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="w-full sm:w-56">
          <Select value={sort} onChange={(e) => { setSort(e.target.value); setPage(0); }}>
            <option value="createdAt,desc">Newest first</option>
            <option value="createdAt,asc">Oldest first</option>
            <option value="title,asc">Title A-Z</option>
            <option value="viewCount,desc">Most viewed</option>
          </Select>
        </div>
      </div>

      {isLoading && <BlogCardSkeletonGrid count={9} />}
      {isError && <ErrorState message="Couldn't load posts right now." onRetry={refetch} />}
      {!isLoading && !isError && data?.content?.length === 0 && (
        <EmptyState title="No matching posts" message="Try a different search term or category." />
      )}
      {!isLoading && !isError && data?.content?.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.content.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination pageNumber={data.pageNumber} totalPages={data.totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
