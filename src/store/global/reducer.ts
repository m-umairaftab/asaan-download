import { createReducer } from '@reduxjs/toolkit';
import { setLanguage, setThemeMode } from './action';
import type { GlobalState } from './type';

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState: GlobalState = {
  language: 'en',
  themeMode: null,
};

// ─── Global Reducer ───────────────────────────────────────────────────────────

export const globalReducer = createReducer(initialState, builder => {
  builder.addCase(setLanguage, (state, action) => {
    state.language = action.payload;
  });

  builder.addCase(setThemeMode, (state, action) => {
    state.themeMode = action.payload;
  });
});
