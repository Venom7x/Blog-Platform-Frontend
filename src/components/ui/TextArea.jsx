import { forwardRef } from 'react';
import clsx from 'clsx';

const TextArea = forwardRef(({ label, error, className, id, rows = 4, ...props }, ref) => {
  const inputId = id || props.name;
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        ref={ref}
        rows={rows}
        className={clsx('input-field resize-y', error && 'border-red-400 focus:ring-red-400', className)}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
});

TextArea.displayName = 'TextArea';
export default TextArea;
