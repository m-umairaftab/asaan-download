/**
 * Centralized asset registry.
 * Import all static assets here to avoid scattered require() calls.
 * Update paths when you replace dummy assets with real ones.
 */

export const Images = {
  ICON: require('../../assets/images/logo.png'),
  SPLASH: require('../../assets/images/logo.png'),
} as const;
