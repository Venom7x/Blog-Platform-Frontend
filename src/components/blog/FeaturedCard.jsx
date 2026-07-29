import { Link } from 'react-router-dom';
import { Heart, MessageCircle } from 'lucide-react';
import Avatar from '@/components/common/Avatar';
import Badge from '@/components/common/Badge';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/utils/formatDate';

export default function FeaturedCard({ post }) {
  if (!post) return null;
  return (
    <Link
      to={ROUTES.POST_DETAILS(post.id)}
      className="group relative block overflow-hidden rounded-3xl shadow-lg"
    >
      <img
        src={post.coverImageUrl || `https://picsum.photos/seed/${post.id}/1200/600`}
        alt={post.title}
        className="h-[420px] w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-8 text-white">
        {post.category && <Badge variant="brand" className="mb-3 bg-white/20 text-white backdrop-blur">{post.category.name}</Badge>}
        <h2 className="max-w-2xl text-2xl font-bold leading-tight sm:text-3xl">{post.title}</h2>
        {post.summary && <p className="mt-3 max-w-xl text-sm text-gray-200 line-clamp-2">{post.summary}</p>}
        <div className="mt-5 flex items-center gap-4">
          <Avatar name={post.author?.fullName || post.author?.username} src={post.author?.avatarUrl} size="sm" />
          <div className="text-xs">
            <p className="font-medium">{post.author?.fullName || post.author?.username}</p>
            <p className="text-gray-300">{formatDate(post.createdAt)}</p>
          </div>
          <span className="ml-auto flex items-center gap-3 text-xs text-gray-200">
            <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" /> {post.likeCount ?? 0}</span>
            <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> {post.commentCount ?? 0}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
