import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Pencil, Trash2, PlusCircle } from 'lucide-react';
import { categoryService } from '@/services/categoryService';
import Spinner from '@/components/common/Spinner';
import ErrorState from '@/components/common/ErrorState';
import EmptyState from '@/components/common/EmptyState';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import TextArea from '@/components/ui/TextArea';
import Button from '@/components/ui/Button';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { useConfirm } from '@/hooks/useConfirm';
import { getErrorMessage } from '@/utils/errorMessage';

export default function CategoriesManagement() {
  const [modalState, setModalState] = useState({ isOpen: false, category: null });
  const queryClient = useQueryClient();
  const { confirm, confirmState } = useConfirm();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['categories'] });

  const createMutation = useMutation({
    mutationFn: (payload) => categoryService.create(payload),
    onSuccess: () => {
      toast.success('Category created');
      invalidate();
      setModalState({ isOpen: false, category: null });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => categoryService.update(id, payload),
    onSuccess: () => {
      toast.success('Category updated');
      invalidate();
      setModalState({ isOpen: false, category: null });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => categoryService.remove(id),
    onSuccess: () => {
      toast.success('Category deleted');
      invalidate();
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleDelete = async (category) => {
    const ok = await confirm({
      title: `Delete "${category.name}"?`,
      message: 'Categories with existing posts cannot be deleted until those posts are reassigned.',
    });
    if (ok) deleteMutation.mutate(category.id);
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Categories</h1>
        <Button onClick={() => setModalState({ isOpen: true, category: null })}>
          <PlusCircle className="h-4 w-4" /> New category
        </Button>
      </div>

      {isLoading && <Spinner />}
      {isError && <ErrorState message="Couldn't load categories." onRetry={refetch} />}
      {!isLoading && !isError && data?.length === 0 && <EmptyState title="No categories yet" />}

      {!isLoading && !isError && data?.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 text-left text-gray-500 dark:border-gray-800">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Description</th>
                <th className="p-4">Posts</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((category) => (
                <tr key={category.id} className="border-b border-gray-50 last:border-0 dark:border-gray-800/60">
                  <td className="p-4 font-medium">{category.name}</td>
                  <td className="max-w-xs truncate p-4 text-gray-500">{category.description}</td>
                  <td className="p-4">{category.postCount}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" className="!px-2 !py-1.5" onClick={() => setModalState({ isOpen: true, category })}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" className="!px-2 !py-1.5 text-red-500" onClick={() => handleDelete(category)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CategoryFormModal
        isOpen={modalState.isOpen}
        category={modalState.category}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => setModalState({ isOpen: false, category: null })}
        onSubmit={(payload) => {
          if (modalState.category) {
            updateMutation.mutate({ id: modalState.category.id, payload });
          } else {
            createMutation.mutate(payload);
          }
        }}
      />

      <ConfirmDialog {...confirmState} />
    </div>
  );
}

function CategoryFormModal({ isOpen, category, onClose, onSubmit, isSubmitting }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    values: { name: category?.name || '', description: category?.description || '' },
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={category ? 'Edit category' : 'New category'}>
      <form
        onSubmit={handleSubmit((values) => {
          onSubmit(values);
          reset();
        })}
        className="space-y-4"
      >
        <Input
          label="Name"
          error={errors.name?.message}
          {...register('name', { required: 'Name is required', maxLength: { value: 100, message: 'Max 100 characters' } })}
        />
        <TextArea
          label="Description"
          rows={3}
          error={errors.description?.message}
          {...register('description', { maxLength: { value: 300, message: 'Max 300 characters' } })}
        />
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {category ? 'Save changes' : 'Create category'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
