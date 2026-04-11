import { API_ROUTES } from '@/constants';
import { DownloadItem, DownloadOptions } from '@/types';
import { apiClient } from './api.client';

/**
 * Service to handle yt-dlp related backend requests.
 */
export const downloadService = {
  /**
   * Fetches server capabilities and supported formats.
   */
  async getCapabilities() {
    const { data } = await apiClient.get(API_ROUTES.CAPABILITIES);
    return data?.data;
  },

  /**
   * Initiates a new download process on the backend.
   */
  async startDownload(options: DownloadOptions) {
    const payload: any = {
      url: options.url,
      mode: options.mode,
    };

    if (options.mode === 'video') {
      payload.container = options.format;
      payload.maxHeight = options.quality !== 'best' ? parseInt(options.quality) : undefined;
    } else if (options.mode === 'audio') {
      payload.audioFormat = options.format;
      payload.audioQuality = options.quality !== 'best' ? options.quality : '0';
    } else if (options.mode === 'playlist') {
      // For playlist, format is actually the sub-mode (video, audio, video-only) passed from UI
      // Quality is the item range (e.g., '1-10', 'all')
      if (options.quality && options.quality !== 'all' && options.quality !== 'custom') {
        const parts = options.quality.split('-');
        if (parts.length === 2) {
          payload.startIndex = parseInt(parts[0]);
          payload.endIndex = parseInt(parts[1]);
        }
      }
    }

    const route =
      options.mode === 'video'
        ? API_ROUTES.DOWNLOAD_VIDEO
        : options.mode === 'audio'
          ? API_ROUTES.DOWNLOAD_AUDIO
          : API_ROUTES.DOWNLOAD_PLAYLIST;

    const { data } = await apiClient.post(route, payload);
    return data?.data;
  },

  /**
   * Fetches the user's previously downloaded files history.
   */
  async getDownloadsHistory(): Promise<DownloadItem[]> {
    const { data } = await apiClient.get(API_ROUTES.FILES_LIST);
    // Usually backend returns { success: true, data: [] }
    return data?.data || [];
  },
};
