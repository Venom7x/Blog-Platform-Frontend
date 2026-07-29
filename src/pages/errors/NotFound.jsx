import { Link } from 'react-router-dom';
import { FileQuestion } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center text-center">
      <FileQuestion className="mb-6 h-20 w-20 text-brand-400" />
      <h1 className="text-4xl font-extrabold">404</h1>
      <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">This page doesn&apos;t exist, or has been moved.</p>
      <Link to={ROUTES.HOME} className="btn-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
