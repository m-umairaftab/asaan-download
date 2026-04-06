// ─── Global Selectors ─────────────────────────────────────────────────────────

import { AppState } from '../store';

export const selectLanguage = (state: AppState) => state.global.language;
