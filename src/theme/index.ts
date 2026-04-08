// ─── Theme (colors, fonts, spacing, tokens) ───────────────────────────────────
export {
  darkColors,
  duration,
  fonts,
  fontSize,
  fontWeight,
  lightColors,
  radius,
  shadows,
  spacing,
} from './theme';
export type { TColors } from './theme';

// ─── Typography (TextStyle presets) ──────────────────────────────────────────
export { Typography } from './typography';
export type { TypographyType } from './typography';

// ─── Theme Provider + hook ────────────────────────────────────────────────────
export { ThemeMode, ThemeProvider, useTheme } from './ThemeProvider';
export type { TStyledTheme } from './ThemeProvider';
