import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

// ─── Keys ─────────────────────────────────────────────────────────────────────

const TOKEN_KEY = 'auth_token';

// ─── Secure Storage (tokens — encrypted, OS keychain/keystore) ────────────────

/**
 * Token storage backed by expo-secure-store.
 *
 * iOS  → Keychain Services (hardware-level encryption)
 * Android → Android Keystore (hardware-backed on modern devices)
 *
 * getToken() returns from in-memory cache for synchronous access during
 * axios interceptors. Call loadToken() once at app startup to populate the cache.
 */
export const storage = {
  // In-memory cache — avoids async calls inside axios request interceptor
  _token: null as string | null,

  // ── Token ──────────────────────────────────────────────────────────────────

  /** Synchronous read from in-memory cache (use after loadToken()) */
  getToken(): string | null {
    return storage._token;
  },

  /** Load token from SecureStore into memory — call once at app startup */
  async loadToken(): Promise<void> {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    storage._token = token;
  },

  /** Save token to SecureStore + update in-memory cache */
  async setToken(token: string): Promise<void> {
    storage._token = token;
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  },

  /** Remove token from SecureStore + clear in-memory cache */
  async clearToken(): Promise<void> {
    storage._token = null;
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  },

  // ── General AsyncStorage (non-sensitive data) ──────────────────────────────

  /** Get any non-sensitive value from AsyncStorage */
  async get(key: string): Promise<string | null> {
    return AsyncStorage.getItem(key);
  },

  /** Set any non-sensitive value in AsyncStorage */
  async set(key: string, value: string): Promise<void> {
    await AsyncStorage.setItem(key, value);
  },

  /** Remove a value from AsyncStorage */
  async remove(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  },

  /** Clear all AsyncStorage (use on full logout) */
  async clearAll(): Promise<void> {
    await AsyncStorage.clear();
  },
};
