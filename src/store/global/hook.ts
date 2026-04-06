import { LANGUAGE_CONFIGS } from '@/localization/types';
import { useAppSelector } from '../store';
import { selectLanguage } from './selector';

// ─── Global Custom Hooks ──────────────────────────────────────────────────────

/** Returns the currently active language code — e.g. 'en' | 'ur' | 'roman' */
export const useCurrentLanguage = () => useAppSelector(selectLanguage);

/** Returns whether the current language is RTL (Urdu) */
export const useIsRTL = () => {
  const language = useAppSelector(selectLanguage);
  return LANGUAGE_CONFIGS[language].isRTL;
};
