// ─── Logger ───────────────────────────────────────────────────────────────────
// Dev-only logging utility — all output is stripped in production.
// Mirrors web project's logger pattern.
//
// Usage:
//   import { logger } from '@/utils/logger'
//   logger.log('User loaded', user)
//   logger.warn('Cache miss', key)
//   logger.error('Request failed', error)

const isDev = process.env.NODE_ENV !== 'production';

type LogData = unknown[];

const prefix = (level: string) => `[${level.toUpperCase()}]`;

export const logger = {
  log: (...args: LogData): void => {
    if (isDev) console.log(prefix('log'), ...args);
  },

  info: (...args: LogData): void => {
    if (isDev) console.info(prefix('info'), ...args);
  },

  warn: (...args: LogData): void => {
    if (isDev) console.warn(prefix('warn'), ...args);
  },

  error: (...args: LogData): void => {
    // Errors log in all envs (for Sentry later)
    console.error(prefix('error'), ...args);
    // TODO: Sentry.captureException(args[0]) once integrated
  },

  /** Development-only — completely removed in production */
  debug: (...args: LogData): void => {
    if (isDev) console.debug(prefix('debug'), ...args);
  },
};
