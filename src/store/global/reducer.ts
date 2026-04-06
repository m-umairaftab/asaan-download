import { createReducer } from '@reduxjs/toolkit'
import type { GlobalState } from './type'
import { setLanguage } from './action'

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState: GlobalState = {
  language: 'en',
}

// ─── Global Reducer ───────────────────────────────────────────────────────────

export const globalReducer = createReducer(initialState, (builder) => {
  builder.addCase(setLanguage, (state, action) => {
    state.language = action.payload
  })
})
