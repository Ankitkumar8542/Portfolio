import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const ThemeContext = createContext(null);

function resolveTheme(preference) {
  if (preference === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return preference;
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(() => localStorage.getItem('theme') || 'dark');
  const [resolved, setResolved] = useState(() => resolveTheme(preference));

  useEffect(() => {
    const applied = resolveTheme(preference);
    setResolved(applied);
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(applied);
    localStorage.setItem('theme', preference);
  }, [preference]);

  useEffect(() => {
    if (preference !== 'system') return undefined;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = () => {
      const applied = resolveTheme('system');
      setResolved(applied);
      document.documentElement.classList.remove('dark', 'light');
      document.documentElement.classList.add(applied);
    };
    mql.addEventListener('change', listener);
    return () => mql.removeEventListener('change', listener);
  }, [preference]);

  const toggleTheme = useCallback(() => {
    setPreference((prev) => {
      const current = resolveTheme(prev);
      return current === 'dark' ? 'light' : 'dark';
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ preference, resolvedTheme: resolved, setPreference, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
