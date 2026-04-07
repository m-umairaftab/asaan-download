/**
 * localization/index.ts
 * i18next initialization — import this file once at app entry (app/_layout.tsx)
 *
 * Usage in components:
 *   import { useTranslation } from 'react-i18next';
 *   const { t } = useTranslation();
 *   <Text>{t('home.welcome')}</Text>
 */

import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './translations/en.json';
import roman from './translations/roman.json';
import ur from './translations/ur.json';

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

export default i18n;
