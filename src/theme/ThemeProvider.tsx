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

import { LANGUAGE_CONFIGS } from '@/localization/types';
import { setThemeMode } from '@/store/global/action';
import { selectLanguage, selectThemeMode } from '@/store/global/selector';
import { useAppDispatch, useAppSelector } from '@/store/store';
import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';
import { ThemeProvider as StyledThemeProvider } from 'styled-components/native';
import type { TColors } from './theme';
import {
  darkColors,
  duration,
  fonts,
  fontSize,
  fontWeight,
  lightColors,
  radius,
  shadows,
  spacing,
} from './theme';
import { Typography } from './typography';

// ─── Enum ─────────────────────────────────────────────────────────────────────
export enum ThemeMode {
  Light = 'light',
  Dark = 'dark',
  /** Follows device system preference (stored as null in Redux) */
  System = 'system',
}

// ─── Types ────────────────────────────────────────────────────────────────────
type TThemeStore = {
  colors: TColors;
  isDark: boolean;
  /** Resolved mode (never System — always Light or Dark after resolution) */
  mode: ThemeMode.Light | ThemeMode.Dark;
  /** The user's explicit choice, including System/Device option */
  themePreference: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  /** Script-appropriate font. Urdu → NotoNastaliqUrdu, others → Inter */
  scriptFont: string;
  /** true when active language is RTL (e.g. Urdu) */
  isRTL: boolean;
};

type TStyledTheme = {
  colors: TColors;
  isDark: boolean;
  mode: ThemeMode.Light | ThemeMode.Dark;
  fonts: typeof fonts;
  spacing: typeof spacing;
  radius: typeof radius;
  fontSize: typeof fontSize;
  fontWeight: typeof fontWeight;
  shadows: typeof shadows;
  duration: typeof duration;
  /** Semantic typography presets — e.g. theme.typography.h1, theme.typography.body2 */
  typography: typeof Typography;
};

export type { TStyledTheme };

// ─── Context ──────────────────────────────────────────────────────────────────
const ThemeCtx = createContext<TThemeStore | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const systemColorScheme = useSystemColorScheme();
  const systemMode = systemColorScheme === 'dark' ? ThemeMode.Dark : ThemeMode.Light;
  const manualMode = useAppSelector(selectThemeMode);

  // Language from Redux (persisted via redux-persist)
  const language = useAppSelector(selectLanguage);
  const langConfig = LANGUAGE_CONFIGS[language];
  const isRTL = langConfig.isRTL;
  // Urdu uses NotoNastaliqUrdu; all others fall back to Inter regular
  const scriptFont = langConfig.fontFamily ?? fonts.regular;

  // null in Redux means System/Device mode
  const themePreference: ThemeMode = manualMode ?? ThemeMode.System;
  const mode: ThemeMode.Light | ThemeMode.Dark =
    themePreference === ThemeMode.System ? systemMode : themePreference;
  const isDark = mode === ThemeMode.Dark;
  const colors = isDark ? darkColors : lightColors;

  const toggleTheme = useCallback(() => {
    // Cycle: Light → Dark → System → Light
    const cycles: ThemeMode[] = [ThemeMode.Light, ThemeMode.Dark, ThemeMode.System];
    const currentIdx = cycles.indexOf(themePreference);
    const nextMode = cycles[(currentIdx + 1) % cycles.length];
    // System = null in Redux (device follows)
    dispatch(setThemeMode(nextMode === ThemeMode.System ? null : nextMode));
  }, [dispatch, themePreference]);

  const setTheme = useCallback(
    (nextMode: ThemeMode) => {
      // System = null in Redux
      dispatch(setThemeMode(nextMode === ThemeMode.System ? null : nextMode));
    },
    [dispatch]
  );

  const styledTheme = useMemo<TStyledTheme>(
    () => ({
      colors: colors as TColors,
      isDark,
      mode,
      fonts,
      spacing,
      radius,
      fontSize,
      fontWeight,
      shadows,
      duration,
      // Static token — no deps needed, object reference is stable
      typography: Typography,
    }),
    [colors, isDark, mode]
  );

  return (
    <StyledThemeProvider theme={styledTheme}>
      <ThemeCtx.Provider
        value={{
          colors: colors as TColors,
          isDark,
          mode,
          themePreference,
          toggleTheme,
          setTheme,
          scriptFont,
          isRTL,
        }}
      >
        {children}
      </ThemeCtx.Provider>
    </StyledThemeProvider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useTheme(): TThemeStore {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
