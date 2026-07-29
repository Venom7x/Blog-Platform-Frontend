import { Link } from 'react-router-dom';
import { Pencil, KeyRound, FileText, Heart } from 'lucide-react';
import Avatar from '@/components/common/Avatar';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/utils/formatDate';

export default function Profile() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="container-page max-w-3xl py-10">
      <div className="card flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
        <Avatar name={user.fullName || user.username} src={user.avatarUrl} size="xl" />
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{user.fullName || user.username}</h1>
          <p className="text-gray-500">@{user.username} · {user.email}</p>
          {user.bio && <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{user.bio}</p>}
          <p className="mt-2 text-xs text-gray-400">Joined {formatDate(user.createdAt)}</p>
        </div>
        <Link to={ROUTES.PROFILE_EDIT} className="btn-outline shrink-0">
          <Pencil className="h-4 w-4" /> Edit profile
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link to={ROUTES.MY_POSTS} className="card flex items-center gap-3 p-5 hover:-translate-y-0.5 hover:shadow-md transition">
          <FileText className="h-5 w-5 text-brand-500" /> My Posts
        </Link>
        <Link to={ROUTES.LIKED_POSTS} className="card flex items-center gap-3 p-5 hover:-translate-y-0.5 hover:shadow-md transition">
          <Heart className="h-5 w-5 text-brand-500" /> Liked Posts
        </Link>
        <Link to={ROUTES.PROFILE_PASSWORD} className="card flex items-center gap-3 p-5 hover:-translate-y-0.5 hover:shadow-md transition">
          <KeyRound className="h-5 w-5 text-brand-500" /> Change Password
        </Link>
      </div>
    </div>
  );
}
