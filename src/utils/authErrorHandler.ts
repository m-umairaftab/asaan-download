import { storage } from './storage';
import { errorToast } from '@/config/toast';
import { logger } from './logger';

// ─── Types ────────────────────────────────────────────────────────────────────

type JwtSocketError = {
  name?: string;
  message?: string;
  response?: { status?: number };
  status?: number;
};

// ─── Guard flag (persists for the lifetime of the JS runtime) ─────────────────

let isHandlingError = false;

// ─── Token Expiration Handler ─────────────────────────────────────────────────

/**
 * Called when a 401 is detected.
 * Clears credentials, shows a native alert, and dispatches logout via the
 * Redux store (lazy import to avoid circular dependency).
 */
export const handleTokenExpiration = async (_error?: unknown): Promise<void> => {
  if (isHandlingError) return;
  isHandlingError = true;

  try {
    // Decide which message to show
    const token = storage.getToken();
    let message: string;

    if (!token) {
      message = 'Your login session has ended. Please sign in again.';
    } else {
      message = 'Your session is invalid. Please sign in again.';
    }

    // Show toast (matches web errorToast)
    errorToast(message);

    // Clear stored token
    await storage.clearToken();

    // Lazy-import store & logout action to avoid circular dependencies.
    // Replace `logoutAction` with your actual logout action once auth slice is ready.
    // Example:
    //   const { store } = await import('@/store/store');
    //   const { logout } = await import('@/store/auth/action');
    //   store.dispatch(logout());
    //
    // And navigate to login:
    //   const { router } = await import('expo-router');
    //   router.replace('/login');

  } catch (err) {
    logger.error('[AuthHandler] Logout failed:', err);
    // Even if logout fails, token is already cleared above
  }
  // NOTE: isHandlingError intentionally stays `true` until app restarts,
  // same behaviour as the web version.
};

// ─── Main Error Handler (used in axios interceptor) ───────────────────────────

/**
 * Call from the axios response error interceptor.
 * Returns `true` if it was a 401 — caller should reject silently.
 */
export const handleAuthError = (error: JwtSocketError): boolean => {
  const status = error?.response?.status ?? error?.status;

  if (status === 401) {
    handleTokenExpiration(error);
    return true;
  }

  return false;
};

// ─── Auth Error Detector (for socket / general use) ──────────────────────────

/**
 * Returns `true` for any kind of authentication failure:
 * - HTTP 401
 * - JWT socket errors (TokenExpiredError, JsonWebTokenError)
 */
export const isAuthError = (error: JwtSocketError): boolean => {
  const status = error?.response?.status ?? error?.status;

  // HTTP 401
  if (status === 401) return true;

  // Socket JWT expiry
  if (
    error?.name === 'TokenExpiredError' ||
    error?.message?.includes('jwt expired') ||
    error?.message?.includes('TokenExpiredError')
  ) {
    return true;
  }

  // Invalid / tampered token
  if (
    error?.name === 'JsonWebTokenError' ||
    error?.message?.includes('invalid token') ||
    error?.message?.includes('JsonWebTokenError')
  ) {
    return true;
  }

  return false;
};

// ─── Test / Manual Reset ──────────────────────────────────────────────────────

/**
 * Reset guard flag — useful in tests or after a successful silent refresh.
 */
export const resetAuthErrorHandler = (): void => {
  isHandlingError = false;
};
