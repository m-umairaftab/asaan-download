import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Styled from 'styled-components/native';

export const ScreenRoot = Styled(SafeAreaView)({
  flex: 1,
});

export const TopControls = Styled(View)({
  position: 'absolute',
  top: 48,
  right: 20,
  zIndex: 10,
  flexDirection: 'row',
  gap: 8,
  alignItems: 'center',
});

export const ActionPill = Styled(Pressable)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 4,
  borderRadius: 999,
  paddingHorizontal: 12,
  paddingVertical: 6,
});

export const ActionPillLabel = Styled(Text)({
  fontSize: 10,
  lineHeight: 16,
});

export const IconCircleButton = Styled(Pressable)({
  width: 36,
  height: 36,
  borderRadius: 999,
  alignItems: 'center',
  justifyContent: 'center',
});

export const ModalBackdrop = Styled(Pressable)({
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
});

export const ModalCard = Styled(Pressable)({
  borderRadius: 20,
  padding: 8,
  minWidth: 240,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.15,
  shadowRadius: 20,
  elevation: 10,
});

export const ModalHeading = Styled(Text)({
  fontSize: 10,
  lineHeight: 16,
  textTransform: 'uppercase',
  letterSpacing: 1.2,
  paddingHorizontal: 12,
  paddingTop: 8,
  paddingBottom: 6,
});

export const LanguageOption = Styled(Pressable)({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 12,
  paddingVertical: 12,
  borderRadius: 12,
  marginBottom: 2,
});

export const OptionHint = Styled(Text)({
  fontSize: 10,
  lineHeight: 16,
});

export const MainContent = Styled(View)({
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: 24,
});

export const TopAccentBar = Styled(View)({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: 6,
  borderBottomLeftRadius: 8,
  borderBottomRightRadius: 8,
});

export const LogoCard = Styled(View)({
  width: 144,
  height: 144,
  borderRadius: 24,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 32,
});

export const LogoImage = Styled(Image)({
  width: 96,
  height: 96,
});

export const WelcomeText = Styled(Text)({
  fontSize: 12,
  lineHeight: 18,
  marginBottom: 4,
});

export const TitleText = Styled(Text)({
  fontSize: 34,
  lineHeight: 40,
  textAlign: 'center',
  marginBottom: 8,
});

export const SubtitleText = Styled(Text)({
  fontSize: 12,
  lineHeight: 18,
  textAlign: 'center',
});

export const DividerRow = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
  marginVertical: 28,
});

export const DividerDot = Styled(View)({
  width: 6,
  height: 6,
  borderRadius: 999,
});

export const UnderDevBadge = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
  paddingHorizontal: 16,
  paddingVertical: 8,
  borderRadius: 999,
});

export const UnderDevDot = Styled(View)({
  width: 8,
  height: 8,
  borderRadius: 999,
});

export const VersionText = Styled(Text)({
  fontSize: 10,
  lineHeight: 16,
  position: 'absolute',
  bottom: 40,
});
