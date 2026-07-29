import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import Avatar from '@/components/common/Avatar';
import CommentForm from '@/components/comment/CommentForm';
import { formatRelativeDate } from '@/utils/formatDate';
import { useAuth } from '@/hooks/useAuth';

export default function CommentItem({ comment, onUpdate, onDelete, isUpdating, isDeleting }) {
  const [isEditing, setIsEditing] = useState(false);
  const { user, isAdmin } = useAuth();
  const canModify = user?.username === comment.author?.username || isAdmin;

  if (isEditing) {
    return (
      <CommentForm
        defaultValue={comment.content}
        submitLabel="Save"
        isSubmitting={isUpdating}
        onSubmit={async (content) => {
          await onUpdate(comment.id, content);
          setIsEditing(false);
        }}
      />
    );
  }

  return (
    <div className="flex gap-3">
      <Avatar name={comment.author?.fullName || comment.author?.username} src={comment.author?.avatarUrl} size="sm" className="shrink-0" />
      <div className="flex-1 rounded-2xl bg-gray-50 p-4 dark:bg-gray-800/60">
        <div className="mb-1 flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold">{comment.author?.fullName || comment.author?.username}</span>
            <span className="ml-2 text-xs text-gray-400">{formatRelativeDate(comment.createdAt)}</span>
          </div>
          {canModify && (
            <div className="flex gap-1">
              {user?.username === comment.author?.username && (
                <button
                  onClick={() => setIsEditing(true)}
                  aria-label="Edit comment"
                  className="rounded-full p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 dark:hover:bg-gray-700"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                onClick={() => onDelete(comment.id)}
                disabled={isDeleting}
                aria-label="Delete comment"
                className="rounded-full p-1.5 text-gray-400 hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-950/40"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
        <p className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">{comment.content}</p>
      </div>
    </div>
  );
}
