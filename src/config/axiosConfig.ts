import Axios, { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { storage } from '@/utils/storage';
import { BASE_URL } from './envConfig';
import { handleAuthError } from '@/utils/authErrorHandler';
import { logger } from '@/utils/logger';

// ─── Axios Instance ───────────────────────────────────────────────────────────

export const axios: AxiosInstance = Axios.create({
  baseURL: BASE_URL,
  headers: {
    'ngrok-skip-browser-warning': 'true',
  },
});

// ─── Request Interceptor ──────────────────────────────────────────────────────

const authRequestInterceptor = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  const token = storage.getToken();

  if (token) {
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
    // 401 → clear token + show session expired alert
    if (handleAuthError(error as any)) {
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
