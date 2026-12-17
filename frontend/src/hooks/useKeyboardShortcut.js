import { useEffect } from 'react';

/**
 * Registers global keyboard shortcuts for search focus (Ctrl/Cmd+K) and Escape dismissal.
 */
export function useKeyboardShortcut({ onFocusSearch, onEscape }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onFocusSearch?.();
      }
      if (e.key === 'Escape') {
        onEscape?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onFocusSearch, onEscape]);
}
