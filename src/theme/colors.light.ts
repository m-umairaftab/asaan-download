import { blackAlpha, blue, slate } from './colors';

export const lightColors = {
  // Backgrounds
  background: slate.slate1,
  backgroundSubtle: slate.slate2,
  surface: '#FFFFFF',
  surfaceRaised: slate.slate2,
  surfaceOverlay: 'rgba(255,255,255,0.95)',

  // Primary (Blue)
  primaryBase: blue.blue1,
  primaryBgSubtle: blue.blue2,
  primaryBg: blue.blue3,
  primaryBgHover: blue.blue4,
  primaryBgActive: blue.blue5,
  primaryLine: blue.blue6,
  primaryBorder: blue.blue7,
  primaryBorderHover: blue.blue8,
  primary: blue.blue9,
  primaryHover: blue.blue10,
  primaryText: blue.blue11,
  primaryTextContrast: blue.blue12,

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
  borderFocus: blue.blue8,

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
  tabActive: blue.blue9,
  tabInactive: slate.slate9,
} as const;

type TColorKeys = keyof typeof lightColors;
export type TColors = Record<TColorKeys, string>;
