import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';

type Theme = 'light' | 'dark';
const storageKey = 'portfolio-theme';

export default function ThemeToggle() {
  const transitioning = useRef(false);
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  );

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = (next: Theme) => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    const sync = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(storageKey); } catch { /* Storage can be unavailable. */ }
      apply(saved === 'light' || saved === 'dark' ? saved : system.matches ? 'dark' : 'light');
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) sync();
    };
    sync();
    system.addEventListener('change', sync);
    window.addEventListener('storage', onStorage);
    return () => {
      system.removeEventListener('change', sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const label = theme === 'dark' ? '切换到浅色模式' : '切换到深色模式';
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    if (transitioning.current) return;
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      flushSync(() => setTheme(next));
      try { localStorage.setItem(storageKey, next); } catch { /* Keep switching in memory. */ }
    };
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }

    // Button center also gives keyboard activation the correct reveal origin.
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty('--theme-reveal-x', `${x}px`);
    root.style.setProperty('--theme-reveal-y', `${y}px`);
    root.style.setProperty('--theme-reveal-radius', `${radius}px`);
    root.classList.add('theme-revealing');
    transitioning.current = true;
    const cleanup = () => {
      root.classList.remove('theme-revealing');
      root.style.removeProperty('--theme-reveal-x');
      root.style.removeProperty('--theme-reveal-y');
      root.style.removeProperty('--theme-reveal-radius');
      transitioning.current = false;
    };
    const transition = document.startViewTransition(apply);
    void transition.finished.then(cleanup, cleanup);
  };

  return <button type="button" className="theme-toggle" aria-label={label} title={label} onClick={toggle}>
    <svg className="theme-icon theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
    <svg className="theme-icon theme-moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.4 14.2A8.7 8.7 0 0 1 9.8 3.6a.6.6 0 0 0-.8-.7 9.4 9.4 0 1 0 12.1 12.1.6.6 0 0 0-.7-.8Z" />
    </svg>
  </button>;
}
