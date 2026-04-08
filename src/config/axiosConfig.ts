import { handleAuthError } from '@/utils/authErrorHandler';
import { logger } from '@/utils/logger';
import { storage } from '@/utils/storage';
import axiosCore, {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import { BASE_URL, IS_PRODUCTION } from './envConfig';

// ─── Axios Instance ───────────────────────────────────────────────────────────

export const axios: AxiosInstance = axiosCore.create({
  baseURL: BASE_URL,
  timeout: 15_000,
  headers: {
    // Skip ngrok browser warning page — development only, stripped in production
    ...(!IS_PRODUCTION && { 'ngrok-skip-browser-warning': 'true' }),
  },
});

// ─── Request Interceptor ──────────────────────────────────────────────────────

const authRequestInterceptor = (
  config: InternalAxiosRequestConfig
): InternalAxiosRequestConfig => {
  const token = storage.getToken();

  if (token) {
    // Token is sent without "Bearer" prefix to match the web app convention.
    // Update to `Bearer ${token}` here AND in the web axios if your backend
    // migrates to standard Bearer auth.
    config.headers.set('Authorization', token);
  }

  config.headers.set('Accept', 'application/json');

  return config;
};

axios.interceptors.request.use(authRequestInterceptor);

// ─── Response Interceptor ─────────────────────────────────────────────────────

axios.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error: AxiosError) => {
    // 401 → clear token + show session expired toast
    if (handleAuthError(error)) {
      return Promise.reject(error);
    }

    // Log 5xx server errors
    const status = error.response?.status ?? 0;
    if (status >= 500) {
      logger.error('[API] Server error:', error.message);
    }

    return Promise.reject(error);
  }
);
