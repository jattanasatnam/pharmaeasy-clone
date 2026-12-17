import { useState, useEffect } from 'react';
import { readJsonStorage, writeJsonStorage } from '../utils';

/**
 * Persists JSON-serializable state in localStorage.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readJsonStorage(key, initialValue));

  useEffect(() => {
    writeJsonStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}
