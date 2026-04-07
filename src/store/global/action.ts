import type { AppLanguage } from '@/localization/types';
import { createAction } from '@reduxjs/toolkit';
import type { AppThemeMode } from './type';

// ─── Global Actions ───────────────────────────────────────────────────────────

export const setLanguage = createAction<AppLanguage>('global/setLanguage');
export const setThemeMode = createAction<AppThemeMode>('global/setThemeMode');
