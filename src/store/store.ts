import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import { persistReducer, persistStore } from 'redux-persist'
import { fileSystemStorage } from './storage'

import { globalReducer } from './global/reducer'

// ─── Persist Configs ──────────────────────────────────────────────────────────
// React Native: AsyncStorage is used instead of localStorage (web)

const globalPersistConfig = {
  key: 'global',
  storage: fileSystemStorage,
}

// ─── Root Reducer ─────────────────────────────────────────────────────────────

const persistedReducer = combineReducers({
  global: persistReducer(globalPersistConfig, globalReducer),
  // servicesCategories: persistReducer(servicesCategoriesPersistConfig, servicesCategoriesReducer),
})

// ─── Store ────────────────────────────────────────────────────────────────────

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})

// ─── Types ────────────────────────────────────────────────────────────────────

export type AppDispatch = typeof store.dispatch
export type AppState = ReturnType<typeof store.getState>

// ─── Typed Hooks (use these everywhere) ──────────────────────────────────────

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector

// ─── Persistor ────────────────────────────────────────────────────────────────

export const persistor = persistStore(store)

export default store
