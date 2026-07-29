import clsx from 'clsx';
import { getInitials } from '@/utils/initials';

const SIZES = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-16 w-16 text-lg', xl: 'h-24 w-24 text-2xl' };

export default function Avatar({ name, src, size = 'md', className }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name || 'avatar'}
        className={clsx('rounded-full object-cover ring-2 ring-white dark:ring-gray-900', SIZES[size], className)}
      />
    );
  }
  return (
    <div
      className={clsx(
        'flex items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-semibold text-white ring-2 ring-white dark:ring-gray-900',
        SIZES[size],
        className,
      )}
    >
      {getInitials(name)}
    </div>
  );
}
