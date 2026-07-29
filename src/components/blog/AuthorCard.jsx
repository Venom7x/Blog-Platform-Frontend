import { Link } from 'react-router-dom';
import Avatar from '@/components/common/Avatar';
import { ROUTES } from '@/constants/routes';

export default function AuthorCard({ author }) {
  if (!author) return null;
  return (
    <Link to={ROUTES.AUTHOR_PROFILE(author.username)} className="card flex items-center gap-4 p-5">
      <Avatar name={author.fullName || author.username} src={author.avatarUrl} size="lg" />
      <div>
        <p className="font-semibold">{author.fullName || author.username}</p>
        <p className="text-sm text-gray-500">@{author.username}</p>
        {author.bio && <p className="mt-1 line-clamp-2 text-xs text-gray-400">{author.bio}</p>}
      </div>
    </Link>
  );
}
