import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

export default function Spinner({ className, size = 24 }) {
  return (
    <div className="flex items-center justify-center py-8">
      <Loader2 className={clsx('animate-spin text-brand-500', className)} size={size} />
    </div>
  );
}
