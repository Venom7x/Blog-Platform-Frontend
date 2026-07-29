import { Link } from 'react-router-dom';
import { Folder } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={ROUTES.CATEGORY_DETAILS(category.id)}
      className="card group flex flex-col items-start gap-3 p-6 transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="rounded-xl bg-brand-50 p-3 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300">
        <Folder className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-semibold group-hover:text-brand-600">{category.name}</h3>
      {category.description && (
        <p className="line-clamp-2 text-sm text-gray-500 dark:text-gray-400">{category.description}</p>
      )}
      <span className="text-xs font-medium text-gray-400">{category.postCount ?? 0} posts</span>
    </Link>
  );
}
