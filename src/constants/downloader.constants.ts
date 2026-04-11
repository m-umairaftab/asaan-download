import { DownloadItem, DownloadMode } from '../types';

export const QUALITY_OPTIONS: Record<string, { label: string; value: string }[]> = {
  video: [
    { label: '4K', value: '2160' },
    { label: '1080p', value: '1080' },
    { label: '720p', value: '720' },
    { label: '480p', value: '480' },
    { label: '360p', value: '360' },
    { label: 'Best', value: 'best' },
  ],
  audio: [
    { label: '320 kbps', value: '320' },
    { label: '256 kbps', value: '256' },
    { label: '192 kbps', value: '192' },
    { label: '128 kbps', value: '128' },
    { label: 'Best', value: 'best' },
  ],
  playlist: [
    { label: 'All Items', value: 'all' },
    { label: '1–10', value: '1-10' },
    { label: '1–25', value: '1-25' },
    { label: '1–50', value: '1-50' },
    { label: 'Custom', value: 'custom' },
  ],
};

export const FORMAT_OPTIONS: Record<string, { label: string; value: string }[]> = {
  video: [
    { label: 'MP4', value: 'mp4' },
    { label: 'MKV', value: 'mkv' },
    { label: 'WEBM', value: 'webm' },
    { label: 'MOV', value: 'mov' },
  ],
  audio: [
    { label: 'MP3', value: 'mp3' },
    { label: 'M4A', value: 'm4a' },
    { label: 'FLAC', value: 'flac' },
    { label: 'OGG', value: 'ogg' },
    { label: 'WAV', value: 'wav' },
  ],
  playlist: [
    { label: 'Video + Audio', value: 'video' },
    { label: 'Audio Only', value: 'audio' },
    { label: 'Video Only', value: 'video-only' },
  ],
};

export const MODE_CONFIG: Record<DownloadMode, { label: string; icon: string; desc: string }> = {
  video: {
    label: 'Video',
    icon: 'videocam',
    desc: 'Paste any video URL from YouTube, Vimeo, Twitter and 1000+ sites.',
  },
  audio: {
    label: 'Audio',
    icon: 'musical-notes',
    desc: 'Extract high-quality audio from any video URL in MP3, M4A or FLAC.',
  },
  playlist: {
    label: 'Playlist',
    icon: 'list',
    desc: 'Download entire playlists or a custom range of items at once.',
  },
};

// Placeholder mock data until real API integration
export const MOCK_DOWNLOADS: DownloadItem[] = [
  {
    id: '1',
    title: 'Never Gonna Give You Up - Rick Astley',
    type: 'video',
    format: 'MP4',
    quality: '1080p',
    size: '124 MB',
    date: 'Today, 2:30 PM',
    duration: '3:32',
  },
  {
    id: '2',
    title: 'Lo-Fi Hip Hop Radio - Beats to Study',
    type: 'audio',
    format: 'MP3',
    quality: '320 kbps',
    size: '8.2 MB',
    date: 'Today, 1:15 PM',
    duration: '5:44',
  },
  {
    id: '3',
    title: 'CS50 Full Course - Harvard University',
    type: 'playlist',
    format: 'MP4',
    quality: '720p',
    size: '1.4 GB',
    date: 'Yesterday',
    itemCount: 25,
  },
  {
    id: '4',
    title: 'Shape of You - Ed Sheeran (Official)',
    type: 'audio',
    format: 'M4A',
    quality: '256 kbps',
    size: '6.8 MB',
    date: 'Yesterday',
    duration: '4:24',
  },
  {
    id: '5',
    title: 'React Native Tutorial for Beginners',
    type: 'video',
    format: 'MKV',
    quality: '720p',
    size: '387 MB',
    date: 'Apr 9',
    duration: '2:15:00',
  },
  {
    id: '6',
    title: 'Top 50 Global Hits - Spotify Playlist',
    type: 'playlist',
    format: 'MP3',
    quality: '192 kbps',
    size: '320 MB',
    date: 'Apr 8',
    itemCount: 50,
  },
];
