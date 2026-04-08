import { errorToast } from '@/config/toast';
import { t } from '@/localization';
import { logger } from './logger';
import { storage } from './storage';

// ─── Types ────────────────────────────────────────────────────────────────────

type JwtSocketError = {
  name?: string;
  message?: string;
  response?: { status?: number };
  status?: number;
};

type AuthErrorHandlerHooks = {
  onUnauthorized?: () => void | Promise<void>;
};

// ─── Guard flag ───────────────────────────────────────────────────────────────

let isHandlingError = false;
let releaseGuardTimeout: ReturnType<typeof setTimeout> | null = null;
const AUTH_ERROR_GUARD_MS = 2500;
let authErrorHooks: AuthErrorHandlerHooks = {};

const releaseErrorGuardSoon = () => {
  if (releaseGuardTimeout) clearTimeout(releaseGuardTimeout);

  releaseGuardTimeout = setTimeout(() => {
    isHandlingError = false;
    releaseGuardTimeout = null;
  }, AUTH_ERROR_GUARD_MS);
};

/** Optional app-level hook registration for unauthorized handling. */
export const configureAuthErrorHandler = (hooks: AuthErrorHandlerHooks): void => {
  authErrorHooks = hooks;
};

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
      message = t('auth.sessionEnded');
    } else {
      message = t('auth.sessionInvalid');
    }

    // Show toast (matches web errorToast)
    errorToast(message);

    // Clear stored token
    await storage.clearToken();

    // Trigger optional app-level unauthorized side effects
    await authErrorHooks.onUnauthorized?.();
  } catch (err) {
    logger.error('[AuthHandler] Logout failed:', err);
  } finally {
    // Keep guard for a short period to avoid duplicate toasts during request bursts.
    releaseErrorGuardSoon();
  }
};

// ─── Main Error Handler (used in axios interceptor) ───────────────────────────

/**
 * Call from the axios response error interceptor.
 * Returns `true` if it was a 401 — caller should reject silently.
 */
export const handleAuthError = (error: JwtSocketError): boolean => {
  const status = error?.response?.status ?? error?.status;

  if (status === 401) {
    void handleTokenExpiration(error);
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
  if (releaseGuardTimeout) {
    clearTimeout(releaseGuardTimeout);
    releaseGuardTimeout = null;
  }
  isHandlingError = false;
};
