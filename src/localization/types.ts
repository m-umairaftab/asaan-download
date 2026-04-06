/**
 * localization/types.ts
 * Language types and config definitions for the app.
 */

import { fonts } from '@/theme';

export type AppLanguage = 'en' | 'ur' | 'roman';

export type LanguageConfig = {
  code: AppLanguage;
  label: string;
  nativeLabel: string; // Label in its own script
  isRTL: boolean;
  fontFamily?: string;
};

export const LANGUAGE_CONFIGS: Record<AppLanguage, LanguageConfig> = {
  en: {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    isRTL: false,
  },
  ur: {
    code: 'ur',
    label: 'Urdu',
    nativeLabel: 'اردو',
    isRTL: true,
    fontFamily: fonts.urdu,  // ← from theme, not hardcoded string
  },
  roman: {
    code: 'roman',
    label: 'Roman Urdu',
    nativeLabel: 'Roman Urdu',
    isRTL: false,
  },
};

export const LANGUAGE_STORAGE_KEY = 'app_language';
