import { API_BASE } from '@/constants/api.routes';
import axios from 'axios';

/**
 * Base API client configured for backend calls.
 * Can be decorated with auth interceptors in the future.
 */
export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  response => {
    // Optionally transform response or unwrap standard structures
    return response;
  },
  error => {
    // Centralized error handling/logging
    const message =
      error.response?.data?.message || error.message || 'An unexpected error occurred';
    console.error(`[API Error]`, message);
    return Promise.reject(new Error(message));
  }
);
