import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'auth_token';

export const storage = {
  /** Auth token (sync-read via in-memory cache) */
  _token: null as string | null,

  getToken(): string | null {
    return storage._token;
  },

  async loadToken(): Promise<void> {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    storage._token = token;
  },

  async setToken(token: string): Promise<void> {
    storage._token = token;
    await AsyncStorage.setItem(TOKEN_KEY, token);
  },

  async clearToken(): Promise<void> {
    storage._token = null;
    await AsyncStorage.removeItem(TOKEN_KEY);
  },
};
