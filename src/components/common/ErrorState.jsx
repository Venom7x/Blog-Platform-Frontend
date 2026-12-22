import { AlertTriangle } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ErrorState({ message = 'Our free-tier database goes to sleep after periods of inactivity and can take 10–15 minutes to wake up. Please wait a moment and try again.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50 py-16 text-center dark:border-red-900/40 dark:bg-red-950/20">
      <div className="mb-4 rounded-full bg-red-100 p-4 dark:bg-red-900/40">
        <AlertTriangle className="h-8 w-8 text-red-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Waking up the server…</h3>
      <p className="mt-1 max-w-sm text-sm text-gray-500 dark:text-gray-400">{message}</p>
      {onRetry && (
        <Button variant="outline" className="mt-5" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
