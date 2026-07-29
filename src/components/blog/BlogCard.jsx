import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import Avatar from '@/components/common/Avatar';
import Badge from '@/components/common/Badge';
import { ROUTES } from '@/constants/routes';
import { formatRelativeDate } from '@/utils/formatDate';
import { estimateReadingTime } from '@/utils/readingTime';

export default function BlogCard({ post, showStatus = false }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="card group flex flex-col overflow-hidden"
    >
      <Link to={ROUTES.POST_DETAILS(post.id)} className="block overflow-hidden">
        <img
          src={post.coverImageUrl || `https://picsum.photos/seed/${post.id}/600/340`}
          alt={post.title}
          loading="lazy"
          className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2">
          {post.category && (
            <Link to={ROUTES.CATEGORY_DETAILS(post.category.id)}>
              <Badge variant="brand">{post.category.name}</Badge>
            </Link>
          )}
          {showStatus && <Badge variant={post.status === 'PUBLISHED' ? 'published' : 'draft'}>{post.status}</Badge>}
        </div>

        <Link to={ROUTES.POST_DETAILS(post.id)}>
          <h3 className="line-clamp-2 text-lg font-bold leading-snug text-gray-900 transition group-hover:text-brand-600 dark:text-gray-100">
            {post.title}
          </h3>
        </Link>

        {post.summary && (
          <p className="mt-2 line-clamp-2 text-sm text-gray-500 dark:text-gray-400">{post.summary}</p>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
          <Link to={ROUTES.AUTHOR_PROFILE(post.author?.username)} className="flex items-center gap-2">
            <Avatar name={post.author?.fullName || post.author?.username} src={post.author?.avatarUrl} size="sm" />
            <div className="text-xs">
              <p className="font-medium text-gray-700 dark:text-gray-200">{post.author?.fullName || post.author?.username}</p>
              <p className="text-gray-400">{formatRelativeDate(post.createdAt)}</p>
            </div>
          </Link>

          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {estimateReadingTime(post.content || post.summary || '')}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="h-3.5 w-3.5" /> {post.likeCount ?? 0}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5" /> {post.commentCount ?? 0}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
