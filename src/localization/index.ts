import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './translations/en.json';
import roman from './translations/roman.json';
import ur from './translations/ur.json';
import type { TranslationKey } from './translationKeys';

const i18n = createInstance();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ur: { translation: ur },
    roman: { translation: roman },
  },
  lng: 'en', // default language
  fallbackLng: 'en', // fallback if key missing
  ns: ['translation'],
  defaultNS: 'translation',
  interpolation: {
    escapeValue: false, // React Native handles XSS
  },
  compatibilityJSON: 'v4', // i18next v26+ requires v4 (v3 deprecated)
});

/**
 * Type-safe shorthand for non-hook translation usage.
 *
 * @param key - A valid dot-notation key from en.json (e.g. 'auth.login')
 *
 * @example
 *   t('auth.login')         // ✅ 'Login'
 *   t('common.error')       // ✅ 'Something went wrong'
 *   t('auth.notExist')      // ❌ TypeScript compile error
 */
export const t = (key: TranslationKey): string => i18n.t(key);

export default i18n;

// ─── Re-exports ───────────────────────────────────────────────────────────────
export type { TranslationKey } from './translationKeys';
