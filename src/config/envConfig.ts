export const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const API_BASE_URL_FROM_ENV = process.env.EXPO_PUBLIC_API_BASE_URL;
const SOCKET_URL_FROM_ENV = process.env.EXPO_PUBLIC_SOCKET_URL;

const resolveEnv = (value: string | undefined, key: string, fallback: string) => {
  if (value && value.trim().length > 0) return value;

  if (IS_PRODUCTION) {
    throw new Error(`[env] Missing required environment variable: ${key}`);
  }

  return fallback;
};

export const BASE_URL = resolveEnv(
  API_BASE_URL_FROM_ENV,
  'EXPO_PUBLIC_API_BASE_URL',
  'http://localhost:3000/'
);

export const SOCKET_URL = resolveEnv(
  SOCKET_URL_FROM_ENV,
  'EXPO_PUBLIC_SOCKET_URL',
  'http://localhost:3000/asaan_download'
);

export const envConfig = {
  baseUrl: BASE_URL,
  socketUrl: SOCKET_URL,
  isDevelopment: !IS_PRODUCTION,
};

export default envConfig;
