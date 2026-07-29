import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { ShieldCheck, ShieldOff, Trash2 } from 'lucide-react';
import { adminService } from '@/services/adminService';
import Avatar from '@/components/common/Avatar';
import Badge from '@/components/common/Badge';
import Spinner from '@/components/common/Spinner';
import ErrorState from '@/components/common/ErrorState';
import Pagination from '@/components/common/Pagination';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import Button from '@/components/ui/Button';
import { useConfirm } from '@/hooks/useConfirm';
import { ROLES } from '@/constants';
import { getErrorMessage } from '@/utils/errorMessage';

export default function UsersManagement() {
  const [page, setPage] = useState(0);
  const queryClient = useQueryClient();
  const { confirm, confirmState } = useConfirm();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin-users', page],
    queryFn: () => adminService.getUsers({ page, size: 15 }),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['admin-users'] });

  const toggleEnabledMutation = useMutation({
    mutationFn: ({ userId, enabled }) => adminService.setUserEnabled(userId, enabled),
    onSuccess: () => {
      toast.success('User status updated');
      invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const toggleAdminMutation = useMutation({
    mutationFn: ({ userId, roles }) => adminService.updateUserRoles(userId, roles),
    onSuccess: () => {
      toast.success('Roles updated');
      invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const deleteMutation = useMutation({
    mutationFn: (userId) => adminService.deleteUser(userId),
    onSuccess: () => {
      toast.success('User deleted');
      invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleToggleAdmin = (user) => {
    const hasAdmin = user.roles.includes(ROLES.ADMIN);
    const nextRoles = hasAdmin ? [ROLES.USER] : [ROLES.USER, ROLES.ADMIN];
    toggleAdminMutation.mutate({ userId: user.id, roles: nextRoles });
  };

  const handleDelete = async (user) => {
    const ok = await confirm({ title: `Delete ${user.username}?`, message: 'This permanently deletes their account, posts and comments.' });
    if (ok) deleteMutation.mutate(user.id);
  };

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState message="Couldn't load users." onRetry={refetch} />;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Users</h1>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-100 text-left text-gray-500 dark:border-gray-800">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">Roles</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.content.map((user) => (
              <tr key={user.id} className="border-b border-gray-50 last:border-0 dark:border-gray-800/60">
                <td className="flex items-center gap-3 p-4">
                  <Avatar name={user.fullName || user.username} src={user.avatarUrl} size="sm" />
                  <div>
                    <p className="font-medium">{user.fullName || user.username}</p>
                    <p className="text-xs text-gray-400">@{user.username}</p>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex gap-1">
                    {user.roles.map((r) => (
                      <Badge key={r} variant={r === ROLES.ADMIN ? 'brand' : 'neutral'}>
                        {r.replace('ROLE_', '')}
                      </Badge>
                    ))}
                  </div>
                </td>
                <td className="p-4">
                  <Badge variant={user.enabled ? 'published' : 'draft'}>{user.enabled ? 'Active' : 'Disabled'}</Badge>
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" className="!px-2 !py-1.5" onClick={() => handleToggleAdmin(user)} title="Toggle admin role">
                      {user.roles.includes(ROLES.ADMIN) ? <ShieldOff className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      className="!px-2 !py-1.5"
                      onClick={() => toggleEnabledMutation.mutate({ userId: user.id, enabled: !user.enabled })}
                      title={user.enabled ? 'Disable user' : 'Enable user'}
                    >
                      {user.enabled ? <ShieldOff className="h-4 w-4 text-amber-500" /> : <ShieldCheck className="h-4 w-4 text-emerald-500" />}
                    </Button>
                    <Button variant="ghost" className="!px-2 !py-1.5 text-red-500" onClick={() => handleDelete(user)} title="Delete user">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination pageNumber={data.pageNumber} totalPages={data.totalPages} onPageChange={setPage} />
      <ConfirmDialog {...confirmState} />
    </div>
  );
}
