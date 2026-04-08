import { QueryClient } from '@tanstack/react-query';
import { onError } from './toast';

// ─── Query Client ─────────────────────────────────────────────────────────────

/**
 * Creates a new QueryClient with sensible defaults for a mobile app.
 *
 * Mirrors the web project's `createQueryClient()` factory pattern so the same
 * client can be recreated (e.g. after logout to clear all cached data).
 */
export const createQueryClient = (): QueryClient =>
  new QueryClient({
    defaultOptions: {
      queries: {
        // Don't re-fetch on window focus — not relevant on mobile, but explicit
        refetchOnWindowFocus: false,
        // Retry once on failure before showing an error
        retry: 1,
        // Data considered fresh for 1 minute
        staleTime: 1000 * 60,
      },
      mutations: {
        // Show a toast for every unhandled mutation error
        onError,
      },
    },
  });

// ─── Singleton Instance ───────────────────────────────────────────────────────

/**
 * App-wide singleton QueryClient.
 * Use `createQueryClient()` if you need a fresh client (e.g. after logout).
 */
export const queryClient = createQueryClient();
