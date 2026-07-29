import { useQuery } from '@tanstack/react-query';
import { categoryService } from '@/services/categoryService';
import CategoryCard from '@/components/blog/CategoryCard';
import Spinner from '@/components/common/Spinner';
import ErrorState from '@/components/common/ErrorState';
import EmptyState from '@/components/common/EmptyState';

export default function CategoryList() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
  });

  return (
    <div className="container-page py-10">
      <h1 className="mb-2 text-3xl font-extrabold">Categories</h1>
      <p className="mb-8 text-gray-500 dark:text-gray-400">Browse articles grouped by topic.</p>

      {isLoading && <Spinner />}
      {isError && <ErrorState message="Couldn't load categories." onRetry={refetch} />}
      {!isLoading && !isError && data?.length === 0 && <EmptyState title="No categories yet" />}
      {!isLoading && !isError && data?.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </div>
  );
}
