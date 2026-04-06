import { TextStyle } from 'react-native';
import { fonts, fontSize, fontWeight } from './theme';

/**
 * Semantic typography styles — ready-to-use TextStyle presets.
 * Composed from tokens; no magic numbers here.
 */
export const Typography = {
  // ── Display ────────────────────────────────────────────────────────────
  display: {
    fontSize: fontSize['5xl'],
    fontWeight: fontWeight.extrabold,
    lineHeight: fontSize['5xl'] * 1.1,
    letterSpacing: -0.5,
    fontFamily: fonts.extrabold,
  } as TextStyle,

  // ── Headings ───────────────────────────────────────────────────────────
  h1: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.bold,
    lineHeight: fontSize['4xl'] * 1.1,
    letterSpacing: -0.3,
    fontFamily: fonts.bold,
  } as TextStyle,

  h2: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    lineHeight: fontSize['3xl'] * 1.2,
    fontFamily: fonts.bold,
  } as TextStyle,

  h3: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.semibold,
    lineHeight: fontSize['2xl'] * 1.2,
    fontFamily: fonts.semibold,
  } as TextStyle,

  h4: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    lineHeight: fontSize.xl * 1.3,
    fontFamily: fonts.semibold,
  } as TextStyle,

  h5: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    lineHeight: fontSize.lg * 1.3,
    fontFamily: fonts.semibold,
  } as TextStyle,

  // ── Body ───────────────────────────────────────────────────────────────
  body1: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.normal,
    lineHeight: fontSize.md * 1.5,
    fontFamily: fonts.regular,
  } as TextStyle,

  body2: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.normal,
    lineHeight: fontSize.base * 1.5,
    fontFamily: fonts.regular,
  } as TextStyle,

  bodyMedium: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    lineHeight: fontSize.base * 1.5,
    fontFamily: fonts.medium,
  } as TextStyle,

  // ── Labels / UI ────────────────────────────────────────────────────────
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    lineHeight: fontSize.sm * 1.4,
    fontFamily: fonts.medium,
  } as TextStyle,

  caption: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.normal,
    lineHeight: fontSize.xs * 1.6,
    fontFamily: fonts.regular,
  } as TextStyle,

  overline: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    lineHeight: fontSize.xs * 1.6,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    fontFamily: fonts.semibold,
  } as TextStyle,

  // ── Button labels ──────────────────────────────────────────────────────
  buttonLg: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    letterSpacing: 0.3,
    fontFamily: fonts.semibold,
  } as TextStyle,

  buttonSm: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    letterSpacing: 0.3,
    fontFamily: fonts.semibold,
  } as TextStyle,
} as const;

export type TypographyType = typeof Typography;
