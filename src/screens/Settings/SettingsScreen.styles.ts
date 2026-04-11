import { Pressable, Text, View } from 'react-native';
import Styled from 'styled-components/native';

// ─── Screen Root ──────────────────────────────────────────────────────────────
export const ScreenRoot = Styled(View)({
  flex: 1,
});

// ─── Header ───────────────────────────────────────────────────────────────────
export const Header = Styled(View)({
  paddingHorizontal: 20,
  paddingTop: 20,
  paddingBottom: 16,
});

export const HeaderTitle = Styled(Text)({
  fontSize: 28,
  fontWeight: '700',
  letterSpacing: -0.5,
});

export const HeaderSubtitle = Styled(Text)({
  fontSize: 13,
  marginTop: 2,
});

// ─── Section ──────────────────────────────────────────────────────────────────
export const Section = Styled(View)({
  marginHorizontal: 20,
  marginBottom: 20,
});

export const SectionLabel = Styled(Text)({
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: 1.4,
  fontWeight: '600',
  marginBottom: 10,
  paddingHorizontal: 4,
});

export const SectionCard = Styled(View)({
  borderRadius: 18,
  borderWidth: 1,
  overflow: 'hidden',
});

// ─── Setting Row ──────────────────────────────────────────────────────────────
export const SettingRow = Styled(Pressable)({
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingVertical: 14,
  gap: 14,
});

export const SettingRowDivider = Styled(View)({
  height: 1,
  marginLeft: 58,
});

export const SettingIconWrap = Styled(View)({
  width: 36,
  height: 36,
  borderRadius: 10,
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
});

export const SettingContent = Styled(View)({
  flex: 1,
  gap: 1,
});

export const SettingTitle = Styled(Text)({
  fontSize: 14,
  fontFamily: 'Inter_500Medium',
});

export const SettingSubtitle = Styled(Text)({
  fontSize: 12,
  fontFamily: 'Inter_400Regular',
});

export const SettingRight = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
});

export const SettingValue = Styled(Text)({
  fontSize: 13,
  fontFamily: 'Inter_400Regular',
});

// ─── Theme Switcher ───────────────────────────────────────────────────────────
export const ThemePickerRow = Styled(View)({
  flexDirection: 'row',
  padding: 4,
  borderRadius: 14,
  gap: 4,
});

export const ThemeOption = Styled(Pressable)({
  flex: 1,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  paddingVertical: 10,
  borderRadius: 10,
  gap: 6,
});

export const ThemeOptionLabel = Styled(Text)({
  fontSize: 12,
  fontFamily: 'Inter_600SemiBold',
});

// ─── App Info Card ────────────────────────────────────────────────────────────
export const AppInfoCard = Styled(View)({
  marginHorizontal: 20,
  borderRadius: 18,
  padding: 20,
  borderWidth: 1,
  alignItems: 'center',
  gap: 8,
  marginBottom: 20,
});

export const AppLogoWrap = Styled(View)({
  width: 64,
  height: 64,
  borderRadius: 18,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 4,
});

export const AppName = Styled(Text)({
  fontSize: 18,
  fontFamily: 'Inter_700Bold',
  letterSpacing: -0.3,
});

export const AppTagline = Styled(Text)({
  fontSize: 12,
  fontFamily: 'Inter_400Regular',
  textAlign: 'center',
});

export const VersionBadge = Styled(View)({
  paddingHorizontal: 12,
  paddingVertical: 4,
  borderRadius: 999,
  borderWidth: 1,
  marginTop: 2,
});

export const VersionText = Styled(Text)({
  fontSize: 11,
  fontFamily: 'Inter_500Medium',
  letterSpacing: 0.4,
});

// ─── Toggle Switch (custom) ───────────────────────────────────────────────────
export const ToggleTrack = Styled(View)({
  width: 44,
  height: 26,
  borderRadius: 999,
  justifyContent: 'center',
  padding: 3,
});

export const ToggleThumb = Styled(View)({
  width: 20,
  height: 20,
  borderRadius: 999,
  backgroundColor: '#FFFFFF',
});
