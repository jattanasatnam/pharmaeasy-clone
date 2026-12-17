import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS } from '../constants';
import { readStorage, writeStorage } from '../utils';

/**
 * Manages application light/dark theme state, body class sync, and storage persistence.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => readStorage(STORAGE_KEYS.THEME, 'light') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
    writeStorage(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}
