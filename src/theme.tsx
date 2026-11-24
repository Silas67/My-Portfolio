import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';

type Theme = 'light' | 'dark';
const ThemeContext = createContext<{theme: Theme; toggleTheme: () => void} | null>(null);

export function ThemeProvider({children}: {children: ReactNode}) {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f3f0e9' : '#0a0f1c');
  }, [theme]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => {
      try { if (localStorage.getItem('agbk-theme')) return; } catch { /* Storage can be unavailable. */ }
      setTheme(query.matches ? 'dark' : 'light');
    };
    const syncTabs = (event: StorageEvent) => {
      if (event.key !== 'agbk-theme') return;
      setTheme(event.newValue === 'light' ? 'light' : event.newValue === 'dark' ? 'dark' : query.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', followSystem);
    window.addEventListener('storage', syncTabs);
    return () => {
      query.removeEventListener('change', followSystem);
      window.removeEventListener('storage', syncTabs);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('agbk-theme', next); } catch { /* Keep the switch usable without storage. */ }
    setTheme(next);
  };

  return <ThemeContext.Provider value={{theme, toggleTheme}}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('ThemeProvider is required');
  return context;
}

export function ThemeToggle() {
  const {theme, toggleTheme} = useTheme();
  return <button className="theme-toggle" type="button" onClick={toggleTheme}
    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {theme === 'dark' ? <><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>
        : <path d="M20.2 15.5A8.5 8.5 0 0 1 8.5 3.8a8.5 8.5 0 1 0 11.7 11.7Z" />}
    </svg>
    <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
  </button>;
}
