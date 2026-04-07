import { blackAlpha, greenDark, slateDark } from './colors';
import type { TColors } from './colors.light';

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
} as const satisfies TColors;
