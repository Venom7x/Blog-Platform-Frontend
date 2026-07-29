import { useCallback, useState } from 'react';

/**
 * Lightweight confirmation-dialog hook. Usage:
 *   const { confirm, confirmState } = useConfirm();
 *   const ok = await confirm({ title: '...', message: '...' });
 *   if (ok) { ... }
 * Render <ConfirmDialog {...confirmState} /> once near the root of the component tree.
 */
export function useConfirm() {
  const [state, setState] = useState({ isOpen: false, title: '', message: '', resolve: null });

  const confirm = useCallback(({ title, message }) => {
    return new Promise((resolve) => {
      setState({ isOpen: true, title, message, resolve });
    });
  }, []);

  const handleClose = useCallback(
    (result) => {
      state.resolve?.(result);
      setState((prev) => ({ ...prev, isOpen: false, resolve: null }));
    },
    [state],
  );

  return {
    confirm,
    confirmState: {
      isOpen: state.isOpen,
      title: state.title,
      message: state.message,
      onConfirm: () => handleClose(true),
      onCancel: () => handleClose(false),
    },
  };
}
