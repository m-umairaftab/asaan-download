/**
 * ThemeProvider.tsx
 *
 * Single theme context for the entire app.
 * Provides: colors, isDark, toggleTheme, setTheme,
 *           scriptFont (script-appropriate font family — Urdu vs Latin),
 *           isRTL (driven by Redux language state)
 *
 * Usage in any screen/component:
 *   const { colors, isDark, toggleTheme, scriptFont, isRTL } = useTheme();
 */

import React, { createContext, useContext, useCallback } from 'react';
import { useColorScheme } from 'nativewind';
import { lightColors, darkColors, fonts } from './theme';
import type { TColors } from './theme';
import { useAppSelector } from '@/store/store';
import { selectLanguage } from '@/store/global/selector';
import { LANGUAGE_CONFIGS } from '@/localization/types';

// ─── Enum ─────────────────────────────────────────────────────────────────────
export enum ThemeMode {
  Light  = 'light',
  Dark   = 'dark',
  System = 'system',
}

// ─── Types ────────────────────────────────────────────────────────────────────
type TThemeStore = {
  colors:      TColors;
  isDark:      boolean;
  mode:        ThemeMode.Light | ThemeMode.Dark;
  toggleTheme: () => void;
  setTheme:    (mode: ThemeMode.Light | ThemeMode.Dark) => void;
  /** Script-appropriate font. Urdu → NotoNastaliqUrdu, others → Inter */
  scriptFont:  string;
  /** true when active language is RTL (e.g. Urdu) */
  isRTL:       boolean;
};

// ─── Context ──────────────────────────────────────────────────────────────────
const ThemeCtx = createContext<TThemeStore | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { colorScheme, setColorScheme } = useColorScheme();

  // Language from Redux (persisted via redux-persist)
  const language    = useAppSelector(selectLanguage);
  const langConfig  = LANGUAGE_CONFIGS[language];
  const isRTL       = langConfig.isRTL;
  // Urdu uses NotoNastaliqUrdu; all others fall back to Inter regular
  const scriptFont  = langConfig.fontFamily ?? fonts.regular;

  const isDark  = colorScheme === 'dark';
  const colors  = isDark ? darkColors : lightColors;

  const toggleTheme = useCallback(() => {
    setColorScheme(isDark ? ThemeMode.Light : ThemeMode.Dark);
  }, [isDark, setColorScheme]);

  const setTheme = useCallback((mode: ThemeMode.Light | ThemeMode.Dark) => {
    setColorScheme(mode);
  }, [setColorScheme]);

  return (
    <ThemeCtx.Provider
      value={{
        colors: colors as TColors,
        isDark,
        mode: (colorScheme ?? ThemeMode.Light) as ThemeMode.Light | ThemeMode.Dark,
        toggleTheme,
        setTheme,
        scriptFont,
        isRTL,
      }}
    >
      {children}
    </ThemeCtx.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useTheme(): TThemeStore {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
