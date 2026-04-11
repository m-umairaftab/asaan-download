export type DownloadMode = 'video' | 'audio' | 'playlist';

export type FileType = 'video' | 'audio' | 'playlist';
export type FilterType = 'all' | FileType;

export interface DownloadItem {
  id: string;
  title: string;
  type: FileType;
  format: string;
  quality: string;
  size: string;
  date: string;
  duration?: string;
  itemCount?: number; // for playlists
}

export interface DownloadOptions {
  mode: DownloadMode;
  quality: string;
  format: string;
  url: string;
}
