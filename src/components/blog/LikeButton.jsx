import { useState } from 'react';
import { Heart } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { likeService } from '@/services/likeService';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getErrorMessage } from '@/utils/errorMessage';
import { ROUTES } from '@/constants/routes';

export default function LikeButton({ postId, initialLiked, initialCount, size = 'md' }) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => likeService.toggle(postId),
    onMutate: async () => {
      // optimistic update for a snappy feel
      setLiked((prev) => !prev);
      setCount((prev) => (liked ? prev - 1 : prev + 1));
    },
    onSuccess: (data) => {
      setLiked(data.liked);
      setCount(data.totalLikes);
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
    },
    onError: (error) => {
      // revert optimistic update
      setLiked((prev) => !prev);
      setCount((prev) => (liked ? prev + 1 : prev - 1));
      toast.error(getErrorMessage(error));
    },
  });

  const handleClick = () => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
      return;
    }
    mutation.mutate();
  };

  const sizeClasses = size === 'lg' ? 'h-6 w-6' : 'h-4 w-4';

  return (
    <button
      onClick={handleClick}
      disabled={mutation.isPending}
      className={clsx(
        'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition',
        liked
          ? 'bg-red-50 text-red-500 dark:bg-red-950/30'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300',
      )}
      aria-pressed={liked}
    >
      <motion.span animate={liked ? { scale: [1, 1.3, 1] } : {}} transition={{ duration: 0.3 }}>
        <Heart className={clsx(sizeClasses, liked && 'fill-red-500 text-red-500')} />
      </motion.span>
      {count}
    </button>
  );
}
