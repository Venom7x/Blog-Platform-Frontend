import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { APP_NAME } from '@/constants';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/40">
      <div className="container-page grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
        <div className="col-span-2">
          <Link to={ROUTES.HOME} className="flex items-center gap-2 text-xl font-bold text-brand-600 dark:text-brand-400">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">B</span>
            {APP_NAME}
          </Link>
          <p className="mt-3 max-w-sm text-sm text-gray-500 dark:text-gray-400">
            A place to read, write and deepen your understanding — for developers, by developers.
          </p>
          <div className="mt-4 flex gap-3">
            <a href="#" aria-label="GitHub" className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Twitter" className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-gray-800 dark:text-gray-100">Explore</h4>
          <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
            <li><Link to={ROUTES.EXPLORE} className="hover:text-brand-600">All Posts</Link></li>
            <li><Link to={ROUTES.CATEGORIES} className="hover:text-brand-600">Categories</Link></li>
            <li><Link to={ROUTES.SEARCH} className="hover:text-brand-600">Search</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-gray-800 dark:text-gray-100">Account</h4>
          <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
            <li><Link to={ROUTES.LOGIN} className="hover:text-brand-600">Log in</Link></li>
            <li><Link to={ROUTES.REGISTER} className="hover:text-brand-600">Sign up</Link></li>
            <li><Link to={ROUTES.EDITOR_NEW} className="hover:text-brand-600">Write a post</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-100 py-6 text-center text-xs text-gray-400 dark:border-gray-800">
        © {new Date().getFullYear()} {APP_NAME}. Built with React & Spring Boot.
      </div>
    </footer>
  );
}
