import type { AppLanguage } from '@/localization/types';
import type { ThemeMode } from '@/theme';

// ─── Global Slice State ───────────────────────────────────────────────────────

export type AppThemeMode = ThemeMode | null;

export type GlobalState = {
  language: AppLanguage;
  themeMode: AppThemeMode;
};
