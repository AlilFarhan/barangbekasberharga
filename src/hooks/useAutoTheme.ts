import { useEffect, useMemo, useState } from 'react';
import {
  getThemeStatusLabel,
  resolveEffectiveTheme,
  ThemeMode,
} from '../utils/theme';

const STORAGE_KEY = 'jhn-theme-mode';

function readInitialMode(): ThemeMode {
  if (typeof window === 'undefined') return 'auto';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'auto') {
      return saved;
    }
  } catch {
    // Ignore storage read restrictions
  }
  return 'auto';
}

export function useAutoTheme() {
  const [mode, setModeState] = useState<ThemeMode>(readInitialMode);
  const [prefersDark, setPrefersDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [currentHour, setCurrentHour] = useState<number>(() =>
    new Date().getHours()
  );

  const setMode = (nextMode: ThemeMode) => {
    setModeState(nextMode);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage write restrictions
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersDark(event.matches);
    };
    setPrefersDark(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentHour(new Date().getHours());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const resolution = useMemo(
    () => resolveEffectiveTheme(mode, prefersDark, currentHour),
    [mode, prefersDark, currentHour]
  );

  useEffect(() => {
    const root = document.documentElement;
    if (resolution.resolved === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [resolution.resolved]);

  const statusLabel = useMemo(
    () => getThemeStatusLabel(mode, resolution),
    [mode, resolution]
  );

  return {
    mode,
    setMode,
    resolvedTheme: resolution.resolved,
    reason: resolution.reason,
    statusLabel,
  };
}
