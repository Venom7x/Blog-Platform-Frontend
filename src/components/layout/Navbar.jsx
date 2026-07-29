import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon, PenSquare, LogOut, User, LayoutDashboard, Bookmark } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import Avatar from '@/components/common/Avatar';
import { ROUTES } from '@/constants/routes';
import { APP_NAME } from '@/constants';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition hover:text-brand-600 dark:hover:text-brand-400 ${
    isActive ? 'text-brand-600 dark:text-brand-400' : 'text-gray-600 dark:text-gray-300'
  }`;

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate(ROUTES.HOME);
  };

  return (
    <header className="sticky top-0 z-40 glass shadow-sm">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to={ROUTES.HOME} className="flex items-center gap-2 text-xl font-bold text-brand-600 dark:text-brand-400">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">B</span>
          {APP_NAME}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to={ROUTES.HOME} className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to={ROUTES.EXPLORE} className={navLinkClass}>
            Explore
          </NavLink>
          <NavLink to={ROUTES.CATEGORIES} className={navLinkClass}>
            Categories
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {isAuthenticated ? (
            <>
              <Link to={ROUTES.EDITOR_NEW} className="btn-secondary">
                <PenSquare className="h-4 w-4" /> Write
              </Link>
              <div className="relative">
                <button onClick={() => setMenuOpen((o) => !o)} className="block">
                  <Avatar name={user?.fullName || user?.username} src={user?.avatarUrl} size="sm" />
                </button>
                {menuOpen && (
                  <div
                    className="card absolute right-0 mt-2 w-56 overflow-hidden py-1"
                    onMouseLeave={() => setMenuOpen(false)}
                  >
                    <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-800">
                      <p className="truncate text-sm font-semibold">{user?.fullName || user?.username}</p>
                      <p className="truncate text-xs text-gray-500">@{user?.username}</p>
                    </div>
                    <Link
                      to={ROUTES.PROFILE}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <User className="h-4 w-4" /> Profile
                    </Link>
                    <Link
                      to={ROUTES.MY_POSTS}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <PenSquare className="h-4 w-4" /> My Posts
                    </Link>
                    <Link
                      to={ROUTES.LIKED_POSTS}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <Bookmark className="h-4 w-4" /> Liked Posts
                    </Link>
                    {isAdmin && (
                      <Link
                        to={ROUTES.ADMIN_DASHBOARD}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <LayoutDashboard className="h-4 w-4" /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <LogOut className="h-4 w-4" /> Log out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to={ROUTES.LOGIN} className="btn-outline">
                Log in
              </Link>
              <Link to={ROUTES.REGISTER} className="btn-primary">
                Sign up
              </Link>
            </>
          )}
        </div>

        <button className="p-2 md:hidden" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle menu">
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-gray-100 px-4 py-4 dark:border-gray-800 md:hidden">
          <div className="flex flex-col gap-4">
            <NavLink to={ROUTES.HOME} className={navLinkClass} onClick={() => setMobileOpen(false)} end>
              Home
            </NavLink>
            <NavLink to={ROUTES.EXPLORE} className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Explore
            </NavLink>
            <NavLink to={ROUTES.CATEGORIES} className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Categories
            </NavLink>
            <button onClick={toggleTheme} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} Toggle theme
            </button>
            <hr className="border-gray-100 dark:border-gray-800" />
            {isAuthenticated ? (
              <>
                <Link to={ROUTES.EDITOR_NEW} className="btn-primary w-full" onClick={() => setMobileOpen(false)}>
                  Write
                </Link>
                <Link to={ROUTES.PROFILE} onClick={() => setMobileOpen(false)}>
                  Profile
                </Link>
                <Link to={ROUTES.MY_POSTS} onClick={() => setMobileOpen(false)}>
                  My Posts
                </Link>
                {isAdmin && (
                  <Link to={ROUTES.ADMIN_DASHBOARD} onClick={() => setMobileOpen(false)}>
                    Admin Dashboard
                  </Link>
                )}
                <button onClick={handleLogout} className="text-left text-red-500">
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to={ROUTES.LOGIN} className="btn-outline w-full" onClick={() => setMobileOpen(false)}>
                  Log in
                </Link>
                <Link to={ROUTES.REGISTER} className="btn-primary w-full" onClick={() => setMobileOpen(false)}>
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
