import { createAction } from '@reduxjs/toolkit'
import type { AppLanguage } from '@/localization/types'

// ─── Global Actions ───────────────────────────────────────────────────────────

export const setLanguage = createAction<AppLanguage>('global/setLanguage')
