import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function Forbidden() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center text-center">
      <ShieldAlert className="mb-6 h-20 w-20 text-red-400" />
      <h1 className="text-4xl font-extrabold">403</h1>
      <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">You don&apos;t have permission to view this page.</p>
      <Link to={ROUTES.HOME} className="btn-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
