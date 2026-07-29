import { useForm } from 'react-hook-form';
import Button from '@/components/ui/Button';
import Avatar from '@/components/common/Avatar';
import { useAuth } from '@/hooks/useAuth';

export default function CommentForm({ onSubmit, isSubmitting, submitLabel = 'Post comment', defaultValue = '' }) {
  const { user } = useAuth();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { content: defaultValue },
  });

  const submit = async (values) => {
    await onSubmit(values.content);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="flex gap-3">
      <Avatar name={user?.fullName || user?.username} src={user?.avatarUrl} size="sm" className="mt-1 shrink-0" />
      <div className="flex-1">
        <textarea
          rows={3}
          placeholder="Share your thoughts..."
          className="input-field resize-none"
          {...register('content', { required: 'Comment cannot be empty', maxLength: { value: 2000, message: 'Max 2000 characters' } })}
        />
        {errors.content && <p className="mt-1 text-xs text-red-500">{errors.content.message}</p>}
        <div className="mt-2 flex justify-end">
          <Button type="submit" isLoading={isSubmitting} className="!px-4 !py-2">
            {submitLabel}
          </Button>
        </div>
      </div>
    </form>
  );
}
