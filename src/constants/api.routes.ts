/**
 * api.routes.ts
 *
 * Single source of truth for every backend API endpoint.
 * Base URL is injected from EXPO_PUBLIC_API_BASE_URL in .env files.
 *
 * Usage:
 *   import { API_BASE, API_ROUTES } from '@/constants';
 *   const url = `${API_BASE}${API_ROUTES.DOWNLOAD_VIDEO}`;
 */

export const API_BASE = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:3000';

export const API_ROUTES = {
  // ── Health / System ──────────────────────────────────────────────────────────
  HEALTH: '/api/health',
  SYSTEM_CHECK: '/api/yt-dlp/system-check',
  CAPABILITIES: '/api/yt-dlp/capabilities',
  MESSAGES: '/api/yt-dlp/messages',

  // ── Metadata / Discovery ─────────────────────────────────────────────────────
  VIDEO_INFO: '/api/yt-dlp/info',
  PLAYLIST_INFO: '/api/yt-dlp/playlist-info',
  FORMATS: '/api/yt-dlp/formats',
  QUALITIES: '/api/yt-dlp/qualities',
  DIRECT_URL: '/api/yt-dlp/direct-url',

  // ── Download ─────────────────────────────────────────────────────────────────
  DOWNLOAD: '/api/yt-dlp/download',
  DOWNLOAD_VIDEO: '/api/yt-dlp/download/video',
  DOWNLOAD_AUDIO: '/api/yt-dlp/download/audio',
  DOWNLOAD_VIDEO_ONLY: '/api/yt-dlp/download/video-only',
  DOWNLOAD_PLAYLIST: '/api/yt-dlp/download/playlist',

  // ── File Library ─────────────────────────────────────────────────────────────
  FILES_LIST: '/api/yt-dlp/downloads',
} as const;
