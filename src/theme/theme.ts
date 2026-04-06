// ─── Raw Palette (palette.js se) ─────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-require-imports
const p = require('./palette.js') as {
  green: Record<string, string>;
  greenDark: Record<string, string>;
  slate: Record<string, string>;
  slateDark: Record<string, string>;
  blackAlpha: Record<string, string>;
};

const { green, greenDark, slate, slateDark, blackAlpha } = p;

// ─── Light Theme ─────────────────────────────────────────────────────────────
export const lightColors = {
  // Backgrounds
  background: slate.slate1,
  backgroundSubtle: slate.slate2,
  surface: '#FFFFFF',
  surfaceRaised: slate.slate2,
  surfaceOverlay: 'rgba(255,255,255,0.95)',

  // Primary (Green)
  primaryBase: green.green1,
  primaryBgSubtle: green.green2,
  primaryBg: green.green3,
  primaryBgHover: green.green4,
  primaryBgActive: green.green5,
  primaryLine: green.green6,
  primaryBorder: green.green7,
  primaryBorderHover: green.green8,
  primary: green.green9, // Main brand color
  primaryHover: green.green10,
  primaryText: green.green11,
  primaryTextContrast: green.green12,

  // Neutral scale
  neutral1: slate.slate1,
  neutral2: slate.slate2,
  neutral3: slate.slate3,
  neutral4: slate.slate4,
  neutral5: slate.slate5,
  neutral6: slate.slate6,
  neutral7: slate.slate7,
  neutral8: slate.slate8,
  neutral9: slate.slate9,

  // Text
  textPrimary: slate.slate12,
  textSecondary: slate.slate11,
  textMuted: slate.slate9,
  textInverse: '#FFFFFF',
  textOnPrimary: '#FFFFFF',

  // Borders
  border: slate.slate6,
  borderStrong: slate.slate8,
  borderFocus: green.green8,

  // Semantic
  success: '#16A34A',
  successBg: '#F0FDF4',
  successBorder: '#86EFAC',
  error: '#DC2626',
  errorBg: '#FEF2F2',
  errorBorder: '#FECACA',
  warning: '#D97706',
  warningBg: '#FFFBEB',
  warningBorder: '#FDE68A',
  info: '#2563EB',
  infoBg: '#EFF6FF',
  infoBorder: '#BFDBFE',

  // Overlay
  overlay: blackAlpha.blackAlpha500,
  overlaySoft: blackAlpha.blackAlpha200,
  transparent: 'transparent',

  // Tab bar
  tabBar: '#FFFFFF',
  tabBarBorder: slate.slate4,
  tabActive: green.green9,
  tabInactive: slate.slate9,
} as const;

// ─── Dark Theme ──────────────────────────────────────────────────────────────
export const darkColors = {
  // Backgrounds
  background: slateDark.slate1,
  backgroundSubtle: slateDark.slate2,
  surface: slateDark.slate3,
  surfaceRaised: slateDark.slate4,
  surfaceOverlay: 'rgba(15,20,25,0.95)',

  // Primary (Green)
  primaryBase: greenDark.green1,
  primaryBgSubtle: greenDark.green2,
  primaryBg: greenDark.green3,
  primaryBgHover: greenDark.green4,
  primaryBgActive: greenDark.green5,
  primaryLine: greenDark.green6,
  primaryBorder: greenDark.green7,
  primaryBorderHover: greenDark.green8,
  primary: greenDark.green9,
  primaryHover: greenDark.green10,
  primaryText: greenDark.green11,
  primaryTextContrast: greenDark.green12,

  // Neutral scale
  neutral1: slateDark.slate1,
  neutral2: slateDark.slate2,
  neutral3: slateDark.slate3,
  neutral4: slateDark.slate4,
  neutral5: slateDark.slate5,
  neutral6: slateDark.slate6,
  neutral7: slateDark.slate7,
  neutral8: slateDark.slate8,
  neutral9: slateDark.slate9,

  // Text
  textPrimary: slateDark.slate12,
  textSecondary: slateDark.slate11,
  textMuted: slateDark.slate9,
  textInverse: '#0A0F14',
  textOnPrimary: '#FFFFFF',

  // Borders
  border: slateDark.slate6,
  borderStrong: slateDark.slate8,
  borderFocus: greenDark.green8,

  // Semantic
  success: '#4ADE80',
  successBg: '#052E16',
  successBorder: '#166534',
  error: '#F87171',
  errorBg: '#450A0A',
  errorBorder: '#991B1B',
  warning: '#FCD34D',
  warningBg: '#422006',
  warningBorder: '#854D0E',
  info: '#60A5FA',
  infoBg: '#0C1A36',
  infoBorder: '#1E3A6E',

  // Overlay
  overlay: blackAlpha.blackAlpha700,
  overlaySoft: blackAlpha.blackAlpha400,
  transparent: 'transparent',

  // Tab bar
  tabBar: slateDark.slate2,
  tabBarBorder: slateDark.slate5,
  tabActive: greenDark.green9,
  tabInactive: slateDark.slate9,
} as const;

export type TColors = typeof lightColors;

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
