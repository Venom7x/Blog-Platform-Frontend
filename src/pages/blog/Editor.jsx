import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Eye, EyeOff, Image as ImageIcon } from 'lucide-react';
import { postService } from '@/services/postService';
import { categoryService } from '@/services/categoryService';
import Input from '@/components/ui/Input';
import TextArea from '@/components/ui/TextArea';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Spinner from '@/components/common/Spinner';
import { ROUTES } from '@/constants/routes';
import { POST_STATUS } from '@/constants';
import { getErrorMessage } from '@/utils/errorMessage';
import { estimateReadingTime } from '@/utils/readingTime';

export default function Editor() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showPreview, setShowPreview] = useState(false);

  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: () => categoryService.getAll() });

  const { data: existingPost, isLoading: postLoading } = useQuery({
    queryKey: ['post', id],
    queryFn: () => postService.getById(id),
    enabled: isEditMode,
  });

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      content: '',
      summary: '',
      coverImageUrl: '',
      categoryId: '',
      status: POST_STATUS.DRAFT,
    },
  });

  useEffect(() => {
    if (existingPost) {
      reset({
        title: existingPost.title,
        content: existingPost.content,
        summary: existingPost.summary || '',
        coverImageUrl: existingPost.coverImageUrl || '',
        categoryId: existingPost.category?.id || '',
        status: existingPost.status,
      });
    }
  }, [existingPost, reset]);

  const watched = watch();

  const saveMutation = useMutation({
    mutationFn: (payload) => (isEditMode ? postService.update(id, payload) : postService.create(payload)),
    onSuccess: (post) => {
      toast.success(isEditMode ? 'Post updated' : 'Post saved');
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['post', post.id] });
      navigate(ROUTES.POST_DETAILS(post.id));
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const onSubmit = (values, status) => {
    saveMutation.mutate({ ...values, categoryId: Number(values.categoryId), status });
  };

  if (isEditMode && postLoading) return <Spinner />;

  return (
    <div className="container-page max-w-4xl py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{isEditMode ? 'Edit post' : 'Write a new post'}</h1>
        <button
          onClick={() => setShowPreview((v) => !v)}
          className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:underline"
        >
          {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {showPreview ? 'Hide preview' : 'Live preview'}
        </button>
      </div>

      <div className={showPreview ? 'grid grid-cols-1 gap-8 lg:grid-cols-2' : ''}>
        <form className="card space-y-5 p-6">
          <Input
            label="Title"
            placeholder="An amazing title for your post"
            error={errors.title?.message}
            {...register('title', { required: 'Title is required', maxLength: { value: 250, message: 'Max 250 characters' } })}
          />

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300">
              <ImageIcon className="h-4 w-4" /> Cover image URL
            </label>
            <Input
              placeholder="https://images.example.com/cover.jpg"
              error={errors.coverImageUrl?.message}
              {...register('coverImageUrl', { maxLength: { value: 500, message: 'Max 500 characters' } })}
            />
            <p className="mt-1 text-xs text-gray-400">
              Paste an image URL (the backend stores a URL, not a file — hook up an upload/CDN service if you need direct file uploads).
            </p>
          </div>

          <Controller
            control={control}
            name="categoryId"
            rules={{ required: 'Please choose a category' }}
            render={({ field }) => (
              <Select label="Category" error={errors.categoryId?.message} {...field}>
                <option value="">Select a category</option>
                {categories?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            )}
          />

          <TextArea
            label="Summary"
            rows={2}
            placeholder="A short teaser shown on post cards (max 500 characters)"
            error={errors.summary?.message}
            {...register('summary', { maxLength: { value: 500, message: 'Max 500 characters' } })}
          />

          <TextArea
            label="Content"
            rows={16}
            placeholder="Write your article..."
            error={errors.content?.message}
            {...register('content', { required: 'Content is required' })}
          />
          <p className="text-xs text-gray-400">{estimateReadingTime(watched.content || '')}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              isLoading={saveMutation.isPending}
              onClick={handleSubmit((values) => onSubmit(values, POST_STATUS.DRAFT))}
            >
              Save as draft
            </Button>
            <Button
              type="button"
              isLoading={saveMutation.isPending}
              onClick={handleSubmit((values) => onSubmit(values, POST_STATUS.PUBLISHED))}
            >
              {isEditMode ? 'Update & publish' : 'Publish'}
            </Button>
            {isEditMode && (
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(ROUTES.POST_DETAILS(id))}
              >
                Cancel
              </Button>
            )}
          </div>
        </form>

        {showPreview && (
          <div className="card p-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Live preview</p>
            {watched.coverImageUrl && (
              <img src={watched.coverImageUrl} alt="" className="mb-4 h-48 w-full rounded-xl object-cover" />
            )}
            <h2 className="text-2xl font-bold">{watched.title || 'Untitled post'}</h2>
            {watched.summary && <p className="mt-2 text-sm text-gray-500">{watched.summary}</p>}
            <div className="prose prose-slate mt-4 max-w-none whitespace-pre-wrap dark:prose-invert">
              {watched.content || 'Start writing to see a preview...'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
