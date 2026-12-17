import { useState, useCallback } from 'react';

/**
 * Manages toast notification queue and automatic dismissal.
 */
export function useToast() {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title, message, type = 'success') => {
      const id = Date.now() + Math.random().toString(36).substring(2, 6);
      const newToast = { id, title, message, type };
      setToasts((prev) => [...prev, newToast]);
      setTimeout(() => {
        removeToast(id);
      }, 3500);
    },
    [removeToast]
  );

  return { toasts, showToast, removeToast };
}
