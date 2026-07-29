import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, FolderTree, MessageSquare, ArrowLeft } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import clsx from 'clsx';

const links = [
  { to: ROUTES.ADMIN_DASHBOARD, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: ROUTES.ADMIN_USERS, label: 'Users', icon: Users },
  { to: ROUTES.ADMIN_POSTS, label: 'Posts', icon: FileText },
  { to: ROUTES.ADMIN_CATEGORIES, label: 'Categories', icon: FolderTree },
  { to: ROUTES.ADMIN_COMMENTS, label: 'Comments', icon: MessageSquare },
];

export default function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-gray-100 p-4 dark:border-gray-800 lg:block">
      <NavLink to={ROUTES.HOME} className="mb-6 flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> Back to site
      </NavLink>
      <nav className="space-y-1">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                isActive
                  ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300'
                  : 'text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800',
              )
            }
          >
            <Icon className="h-4 w-4" /> {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
