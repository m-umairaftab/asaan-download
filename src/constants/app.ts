export const APP_NAME = 'Asaan Download';
export const APP_SLUG = 'asaan-download-app';
export const APP_VERSION = '1.0.0';
export const APP_BUNDLE_ID = 'com.tacticminds.asaandownload';

export const SUPPORTED_LANGUAGES = ['en', 'ur', 'roman'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];
