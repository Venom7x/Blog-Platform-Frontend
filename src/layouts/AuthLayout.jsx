import { Link, Outlet } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { APP_NAME } from '@/constants';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-100 px-4 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="w-full max-w-md">
        <Link
          to={ROUTES.HOME}
          className="mb-8 flex items-center justify-center gap-2 text-2xl font-bold text-brand-600 dark:text-brand-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white">B</span>
          {APP_NAME}
        </Link>
        <div className="card p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
