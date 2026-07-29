import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import AdminLayout from '@/layouts/AdminLayout';
import ProtectedRoute from '@/routes/ProtectedRoute';
import AdminRoute from '@/routes/AdminRoute';
import PublicOnlyRoute from '@/routes/PublicOnlyRoute';
import Spinner from '@/components/common/Spinner';

// Route-based code splitting: each page is its own chunk, fetched on navigation.
const Home = lazy(() => import('@/pages/blog/Home'));
const Explore = lazy(() => import('@/pages/blog/Explore'));
const SearchResults = lazy(() => import('@/pages/blog/SearchResults'));
const BlogDetails = lazy(() => import('@/pages/blog/BlogDetails'));
const AuthorProfile = lazy(() => import('@/pages/blog/AuthorProfile'));
const Editor = lazy(() => import('@/pages/blog/Editor'));

const CategoryList = lazy(() => import('@/pages/categories/CategoryList'));
const CategoryDetails = lazy(() => import('@/pages/categories/CategoryDetails'));

const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));

const Profile = lazy(() => import('@/pages/profile/Profile'));
const EditProfile = lazy(() => import('@/pages/profile/EditProfile'));
const ChangePassword = lazy(() => import('@/pages/profile/ChangePassword'));
const MyPosts = lazy(() => import('@/pages/profile/MyPosts'));
const LikedPosts = lazy(() => import('@/pages/profile/LikedPosts'));

const Dashboard = lazy(() => import('@/pages/admin/Dashboard'));
const UsersManagement = lazy(() => import('@/pages/admin/UsersManagement'));
const PostsManagement = lazy(() => import('@/pages/admin/PostsManagement'));
const CategoriesManagement = lazy(() => import('@/pages/admin/CategoriesManagement'));
const CommentsModeration = lazy(() => import('@/pages/admin/CommentsModeration'));

const NotFound = lazy(() => import('@/pages/errors/NotFound'));
const Forbidden = lazy(() => import('@/pages/errors/Forbidden'));

export default function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        {/* Public + optionally-authenticated pages share the main site chrome */}
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.EXPLORE} element={<Explore />} />
          <Route path={ROUTES.SEARCH} element={<SearchResults />} />
          <Route path="/posts/:id" element={<BlogDetails />} />
          <Route path="/authors/:username" element={<AuthorProfile />} />
          <Route path={ROUTES.CATEGORIES} element={<CategoryList />} />
          <Route path="/categories/:id" element={<CategoryDetails />} />
          <Route path={ROUTES.FORBIDDEN} element={<Forbidden />} />

          {/* Authenticated-only pages */}
          <Route element={<ProtectedRoute />}>
            <Route path="/editor/new" element={<Editor />} />
            <Route path="/editor/:id" element={<Editor />} />
            <Route path={ROUTES.PROFILE} element={<Profile />} />
            <Route path={ROUTES.PROFILE_EDIT} element={<EditProfile />} />
            <Route path={ROUTES.PROFILE_PASSWORD} element={<ChangePassword />} />
            <Route path={ROUTES.MY_POSTS} element={<MyPosts />} />
            <Route path={ROUTES.LIKED_POSTS} element={<LikedPosts />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Auth pages use their own centered layout, and are hidden once logged in */}
        <Route element={<PublicOnlyRoute />}>
          <Route element={<AuthLayout />}>
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route path={ROUTES.REGISTER} element={<Register />} />
          </Route>
        </Route>

        {/* Admin-only pages use the sidebar admin shell */}
        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path={ROUTES.ADMIN_DASHBOARD} element={<Dashboard />} />
            <Route path={ROUTES.ADMIN_USERS} element={<UsersManagement />} />
            <Route path={ROUTES.ADMIN_POSTS} element={<PostsManagement />} />
            <Route path={ROUTES.ADMIN_CATEGORIES} element={<CategoriesManagement />} />
            <Route path={ROUTES.ADMIN_COMMENTS} element={<CommentsModeration />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}
