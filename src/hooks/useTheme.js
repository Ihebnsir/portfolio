import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

const readStored = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

// Dark by default. Choosing light is remembered; choosing dark again clears it.
function useTheme() {
  const [theme, setTheme] = useState(readStored);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') root.dataset.theme = 'light';
    else delete root.dataset.theme;
    // Browser UI colour follows the page background.
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f7fb' : '#0b1220');
    try {
      if (theme === 'light') window.localStorage.setItem(STORAGE_KEY, 'light');
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((current) => (current === 'dark' ? 'light' : 'dark')), []);

  return { theme, toggle };
}

export default useTheme;
