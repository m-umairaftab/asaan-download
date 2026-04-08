import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { persistReducer, persistStore } from 'redux-persist';
import { fileSystemStorage } from './storage';

import { globalReducer } from './global/reducer';

// ─── Persist Configs ──────────────────────────────────────────────────────────
// React Native: AsyncStorage is used instead of localStorage (web)

const globalPersistConfig = {
  key: 'global',
  storage: fileSystemStorage,
  // Explicit whitelist: only persist what we need.
  // Any future sensitive state added to GlobalState will NOT be persisted by default.
  whitelist: ['language', 'themeMode'] as (keyof import('./global/type').GlobalState)[],
};

// ─── Root Reducer ─────────────────────────────────────────────────────────────

const persistedReducer = combineReducers({
  global: persistReducer(globalPersistConfig, globalReducer),
  // Add new feature reducers here as the app grows:
  // e.g. auth: authReducer, properties: propertiesReducer
});

// ─── Store ────────────────────────────────────────────────────────────────────

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

// ─── Types ────────────────────────────────────────────────────────────────────

export type AppDispatch = typeof store.dispatch;
export type AppState = ReturnType<typeof store.getState>;

// ─── Typed Hooks (use these everywhere) ──────────────────────────────────────

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector;

// ─── Persistor ────────────────────────────────────────────────────────────────

export const persistor = persistStore(store);

export default store;
