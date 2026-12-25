import { atom, useAtom } from 'jotai';
import { useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';

const saved = localStorage.getItem('theme');
const preference = atom<Theme | null>(
  saved === 'dark' || saved === 'light' ? saved : null,
);
const media = window.matchMedia('(prefers-color-scheme: dark)');
const subscribe = (notify: () => void) => {
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};

export const useTheme = () => {
  const [override, setOverride] = useAtom(preference);
  const dark = useSyncExternalStore(subscribe, () => media.matches);
  const theme = override ?? (dark ? 'dark' : 'light');

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setOverride(next);
    localStorage.setItem('theme', next);
  };

  return { theme, toggleTheme };
};
