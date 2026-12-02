export type ThemeMode = 'auto' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';
export type ThemeReason = 'manual' | 'system' | 'schedule';

export interface ThemeResolution {
  resolved: ResolvedTheme;
  reason: ThemeReason;
}

/**
 * Nighttime schedule window for automatic dark mode: 18:00 through 05:59 local time.
 */
export function isNightHour(hour: number): boolean {
  const normalized = ((Math.floor(hour) % 24) + 24) % 24;
  return normalized >= 18 || normalized < 6;
}

/**
 * Resolves the effective theme ('light' | 'dark') given the user's mode,
 * OS prefers-color-scheme preference, and current local hour.
 */
export function resolveEffectiveTheme(
  mode: ThemeMode,
  prefersDark: boolean,
  hour: number
): ThemeResolution {
  if (mode === 'dark') {
    return { resolved: 'dark', reason: 'manual' };
  }
  if (mode === 'light') {
    return { resolved: 'light', reason: 'manual' };
  }
  if (prefersDark) {
    return { resolved: 'dark', reason: 'system' };
  }
  if (isNightHour(hour)) {
    return { resolved: 'dark', reason: 'schedule' };
  }
  return { resolved: 'light', reason: 'schedule' };
}

export function getThemeStatusLabel(
  mode: ThemeMode,
  resolution: ThemeResolution
): string {
  if (mode === 'light') return 'Terang';
  if (mode === 'dark') return 'Gelap';
  if (resolution.resolved === 'dark') {
    return resolution.reason === 'system'
      ? 'Otomatis · Gelap (Sistem)'
      : 'Otomatis · Gelap (Malam)';
  }
  return 'Otomatis · Terang (Siang)';
}
