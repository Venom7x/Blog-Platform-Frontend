import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useMutation } from '@tanstack/react-query';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { userService } from '@/services/userService';
import { ROUTES } from '@/constants/routes';
import { getErrorMessage } from '@/utils/errorMessage';

export default function ChangePassword() {
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const newPassword = watch('newPassword');

  const mutation = useMutation({
    mutationFn: (payload) => userService.changePassword(payload),
    onSuccess: () => {
      toast.success('Password changed successfully');
      navigate(ROUTES.PROFILE);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  return (
    <div className="container-page max-w-md py-10">
      <h1 className="mb-6 text-2xl font-bold">Change password</h1>
      <form onSubmit={handleSubmit((values) => mutation.mutate(values))} className="card space-y-5 p-6">
        <Input
          label="Current password"
          type="password"
          error={errors.currentPassword?.message}
          {...register('currentPassword', { required: 'Current password is required' })}
        />
        <Input
          label="New password"
          type="password"
          error={errors.newPassword?.message}
          {...register('newPassword', {
            required: 'New password is required',
            minLength: { value: 8, message: 'At least 8 characters' },
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
              message: 'Include an uppercase, lowercase letter and a digit',
            },
          })}
        />
        <Input
          label="Confirm new password"
          type="password"
          error={errors.confirmNewPassword?.message}
          {...register('confirmNewPassword', {
            required: 'Please confirm your new password',
            validate: (v) => v === newPassword || 'Passwords do not match',
          })}
        />
        <Button type="submit" isLoading={mutation.isPending} className="w-full">
          Update password
        </Button>
      </form>
    </div>
  );
}
