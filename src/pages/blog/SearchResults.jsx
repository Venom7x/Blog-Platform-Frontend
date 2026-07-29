import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { postService } from '@/services/postService';
import BlogCard from '@/components/blog/BlogCard';
import { BlogCardSkeletonGrid } from '@/components/common/SkeletonLoader';
import EmptyState from '@/components/common/EmptyState';
import ErrorState from '@/components/common/ErrorState';
import Pagination from '@/components/common/Pagination';
import SearchBar from '@/components/common/SearchBar';
import { DEFAULT_PAGE_SIZE } from '@/constants';
import { Search } from 'lucide-react';

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [term, setTerm] = useState(query);
  const [page, setPage] = useState(0);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['posts', 'search', query, page],
    queryFn: () => postService.getPublishedPosts({ title: query, page, size: DEFAULT_PAGE_SIZE }),
    enabled: Boolean(query),
  });

  const handleSubmit = (value) => {
    setSearchParams(value ? { q: value } : {});
    setPage(0);
  };

  return (
    <div className="container-page py-10">
      <h1 className="mb-6 text-3xl font-extrabold">Search articles</h1>
      <div className="mb-8 max-w-xl">
        <SearchBar value={term} onChange={setTerm} onSubmit={handleSubmit} placeholder="Search by title..." />
      </div>

      {!query && <EmptyState icon={Search} title="Type something to search" message="Search across all published article titles." />}
      {query && isLoading && <BlogCardSkeletonGrid count={6} />}
      {query && isError && <ErrorState message="Search failed. Please try again." onRetry={refetch} />}
      {query && !isLoading && !isError && data?.content?.length === 0 && (
        <EmptyState icon={Search} title={`No results for "${query}"`} message="Try a different keyword." />
      )}
      {query && !isLoading && !isError && data?.content?.length > 0 && (
        <>
          <p className="mb-4 text-sm text-gray-500">{data.totalElements} result(s) for &quot;{query}&quot;</p>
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
