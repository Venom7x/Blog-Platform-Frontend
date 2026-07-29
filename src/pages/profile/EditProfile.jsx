import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useMutation } from '@tanstack/react-query';
import Input from '@/components/ui/Input';
import TextArea from '@/components/ui/TextArea';
import Button from '@/components/ui/Button';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { useConfirm } from '@/hooks/useConfirm';
import { useAuth } from '@/hooks/useAuth';
import { userService } from '@/services/userService';
import { ROUTES } from '@/constants/routes';
import { getErrorMessage } from '@/utils/errorMessage';
import { Trash2 } from 'lucide-react';

export default function EditProfile() {
  const { user, refreshProfile, logout } = useAuth();
  const navigate = useNavigate();
  const { confirm, confirmState } = useConfirm();

  const { register, handleSubmit } = useForm({
    defaultValues: {
      fullName: user?.fullName || '',
      bio: user?.bio || '',
      avatarUrl: user?.avatarUrl || '',
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload) => userService.updateProfile(payload),
    onSuccess: async () => {
      toast.success('Profile updated');
      await refreshProfile();
      navigate(ROUTES.PROFILE);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const deleteMutation = useMutation({
    mutationFn: () => userService.deleteAccount(),
    onSuccess: () => {
      toast.success('Account deleted. Sorry to see you go!');
      logout();
      navigate(ROUTES.HOME);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleDeleteAccount = async () => {
    const ok = await confirm({
      title: 'Delete your account?',
      message: 'This permanently deletes your account, posts, and comments. This cannot be undone.',
    });
    if (ok) deleteMutation.mutate();
  };

  return (
    <div className="container-page max-w-2xl py-10">
      <h1 className="mb-6 text-2xl font-bold">Edit profile</h1>

      <form onSubmit={handleSubmit((values) => updateMutation.mutate(values))} className="card space-y-5 p-6">
        <Input label="Full name" {...register('fullName', { maxLength: 150 })} />
        <Input label="Avatar URL" placeholder="https://..." {...register('avatarUrl', { maxLength: 500 })} />
        <TextArea label="Bio" rows={4} placeholder="Tell readers about yourself..." {...register('bio', { maxLength: 500 })} />
        <Button type="submit" isLoading={updateMutation.isPending}>
          Save changes
        </Button>
      </form>

      <div className="card mt-8 border border-red-100 p-6 dark:border-red-900/40">
        <h2 className="mb-1 font-semibold text-red-500">Danger zone</h2>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
          Deleting your account is permanent and will remove all of your posts and comments.
        </p>
        <Button variant="danger" onClick={handleDeleteAccount} isLoading={deleteMutation.isPending}>
          <Trash2 className="h-4 w-4" /> Delete my account
        </Button>
      </div>

      <ConfirmDialog {...confirmState} />
    </div>
  );
}
