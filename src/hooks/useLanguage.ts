/**
 * hooks/useLanguage.ts
 * Language switch hook — i18n sync + Redux dispatch.
 * RTL is handled via ThemeProvider (no I18nManager flip needed → no restart).
 *
 * Usage:
 *   import { useLanguage } from '@/hooks';
 *   const { currentLanguage, changeLanguage, languageOptions } = useLanguage();
 */

import { useCallback } from 'react'
import i18n from 'i18next'
import { useAppDispatch, useAppSelector } from '@/store/store'
import { setLanguage } from '@/store/global/action'
import { selectLanguage } from '@/store/global/selector'
import { type AppLanguage, LANGUAGE_CONFIGS } from '@/localization/types'

export function useLanguage() {
  const dispatch = useAppDispatch()
  const language = useAppSelector(selectLanguage)

  const currentConfig = LANGUAGE_CONFIGS[language]

  /**
   * Switch language instantly.
   * 1. Redux dispatch → redux-persist saves to AsyncStorage
   * 2. i18n.changeLanguage → translations update immediately
   * 3. ThemeProvider reactively picks up new scriptFont + isRTL from Redux
   * No I18nManager flip → no restart required.
   */
  const changeLanguage = useCallback(
    async (lang: AppLanguage): Promise<void> => {
      dispatch(setLanguage(lang))
      await i18n.changeLanguage(lang)
    },
    [dispatch],
  )

  /** All language options — use to render a language picker */
  const languageOptions = Object.values(LANGUAGE_CONFIGS)

  return {
    currentLanguage: language,
    currentConfig,
    changeLanguage,
    languageOptions,
  }
}
