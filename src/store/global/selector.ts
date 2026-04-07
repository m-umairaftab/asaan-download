// ─── Global Selectors ─────────────────────────────────────────────────────────

import { AppState } from '../store';

export const selectLanguage = (state: AppState) => state.global.language;
export const selectThemeMode = (state: AppState) => state.global.themeMode;
