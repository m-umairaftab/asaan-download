export { darkColors } from './colors.dark';
export { lightColors } from './colors.light';
export type { TColors } from './colors.light';

// ─── Font Family Tokens ───────────────────────────────────────────────────────
// Strings must match expo-google-fonts/inter font names exactly.
export const fonts = {
  // ── Inter (Latin / Roman Urdu) ─────────────────────────────────────────────
  thin: 'Inter_100Thin',
  extralight: 'Inter_200ExtraLight',
  light: 'Inter_300Light',
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extrabold: 'Inter_800ExtraBold',
  black: 'Inter_900Black',
  // ── Urdu Nastaliq ──────────────────────────────────────────────────────────
  // Loaded in app/_layout.tsx via @expo-google-fonts/noto-nastaliq-urdu
  urdu: 'NotoNastaliqUrdu_400Regular',
} as const;

// ─── Spacing ─────────────────────────────────────────────────────────────────
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

// ─── Border Radius ────────────────────────────────────────────────────────────
export const radius = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999,
} as const;

// ─── Font Size Scale ──────────────────────────────────────────────────────────
export const fontSize = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 34,
  '5xl': 40,
} as const;

// ─── Font Weight ──────────────────────────────────────────────────────────────
export const fontWeight = {
  thin: '100' as const,
  light: '300' as const,
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
  black: '900' as const,
} as const;

// ─── Animation Duration (ms) ─────────────────────────────────────────────────
export const duration = {
  fast: 150,
  base: 250,
  slow: 400,
  slower: 600,
} as const;

// ─── Shadow Presets ───────────────────────────────────────────────────────────
export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  green: {
    shadowColor: 'hsl(151, 55%, 41.5%)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 6,
  },
} as const;
