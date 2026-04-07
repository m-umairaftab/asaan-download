export const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:3000/';
export const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL ?? 'http://localhost:3000/asaan_dealing';

export const envConfig = {
  baseUrl: BASE_URL,
  socketUrl: SOCKET_URL,
  isDevelopment: process.env.NODE_ENV !== 'production',
};

export default envConfig;
