/**
 * hooks/useLanguage.ts
 * Language switch hook — i18n sync + Redux dispatch.
 *
 * Usage:
 *   import { useLanguage } from '@/hooks';
 *   const { currentLanguage, changeLanguage, languageOptions } = useLanguage();
 */

import i18n from '@/localization';
import { type AppLanguage, LANGUAGE_CONFIGS } from '@/localization/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { setLanguage } from '@/store/global/action';
import { selectLanguage } from '@/store/global/selector';
import { useCallback } from 'react';

export function useLanguage() {
  const dispatch = useAppDispatch();
  const language = useAppSelector(selectLanguage);

  const currentConfig = LANGUAGE_CONFIGS[language];

  /**
   * Switch language instantly.
   * 1. Redux dispatch → redux-persist saves to AsyncStorage
   * 2. i18n.changeLanguage → translations update immediately
   */
  const changeLanguage = useCallback(
    async (lang: AppLanguage): Promise<void> => {
      dispatch(setLanguage(lang));
      await i18n.changeLanguage(lang);
    },
    [dispatch]
  );

  /** All language options — use to render a language picker */
  const languageOptions = Object.values(LANGUAGE_CONFIGS);

  return {
    currentLanguage: language,
    currentConfig,
    changeLanguage,
    languageOptions,
  };
}
