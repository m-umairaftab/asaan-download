/**
 * store/storage.ts
 * Redux-persist storage adapter for AsyncStorage v2 (Expo SDK 54).
 *
 * AsyncStorage.getItem returns Promise<string | null> which is
 * directly compatible with redux-persist's Storage interface — no cast needed.
 */

import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Storage } from 'redux-persist'

export const fileSystemStorage: Storage = {
  setItem:    (key, value) => AsyncStorage.setItem(key, value),
  getItem:    (key)        => AsyncStorage.getItem(key),
  removeItem: (key)        => AsyncStorage.removeItem(key),
}
