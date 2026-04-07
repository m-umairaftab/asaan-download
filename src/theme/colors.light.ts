import { blackAlpha, green, slate } from './colors';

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
  primary: green.green9,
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

type TColorKeys = keyof typeof lightColors;
export type TColors = Record<TColorKeys, string>;
