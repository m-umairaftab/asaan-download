/**
 * localization/translationKeys.ts
 *
 * Auto-synced type from `en.json` — the source of truth for all translation keys.
 *
 * HOW TO USE:
 *   import { t } from '@/localization';
 *   t('auth.login')          // ✅ type-checked
 *   t('auth.typo')           // ❌ TypeScript error
 *
 * HOW TO UPDATE:
 *   Add new keys to en.json first, then add the matching ur.json / roman.json values.
 *   TypeScript will automatically enforce that all callers use valid keys.
 */

import type en from './translations/en.json';

// ─── Flatten nested JSON keys into dot-notation strings ──────────────────────
// e.g. { auth: { login: '…' } } → 'auth.login'

type Leaves<T, Prefix extends string = ''> = T extends string
  ? Prefix
  : {
      [K in keyof T & string]: Leaves<T[K], Prefix extends '' ? K : `${Prefix}.${K}`>;
    }[keyof T & string];

/** All valid translation key paths — e.g. 'auth.login' | 'common.error' | … */
export type TranslationKey = Leaves<typeof en>;
