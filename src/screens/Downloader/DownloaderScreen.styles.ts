import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Styled from 'styled-components/native';

// ─── Screen & Layout ──────────────────────────────────────────────────────────
export const ScreenRoot = Styled(View)({
  flex: 1,
});

export const ScrollContainer = Styled(ScrollView)({
  flex: 1,
});

export const ScrollContent = Styled(View)({
  paddingHorizontal: 20,
  paddingBottom: 40,
});

// ─── Header ───────────────────────────────────────────────────────────────────
export const Header = Styled(View)({
  paddingHorizontal: 20,
  paddingTop: 20,
  paddingBottom: 16,
});

export const HeaderRow = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 4,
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

// ─── URL Input Card ───────────────────────────────────────────────────────────
export const InputCard = Styled(View)({
  borderRadius: 20,
  padding: 16,
  marginBottom: 20,
  borderWidth: 1,
});

export const InputLabel = Styled(Text)({
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: 1.4,
  fontWeight: '600',
  marginBottom: 10,
});

export const InputRow = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  borderRadius: 14,
  borderWidth: 1.5,
  overflow: 'hidden',
});

export const UrlInput = Styled(TextInput)({
  flex: 1,
  fontSize: 14,
  paddingHorizontal: 14,
  paddingVertical: 14,
  fontFamily: 'Inter_400Regular',
});

export const PasteButton = Styled(Pressable)({
  paddingHorizontal: 14,
  paddingVertical: 14,
  alignItems: 'center',
  justifyContent: 'center',
});

export const ClearButton = Styled(Pressable)({
  paddingHorizontal: 10,
  paddingVertical: 14,
  alignItems: 'center',
  justifyContent: 'center',
});

// ─── Segmented Control Tabs ───────────────────────────────────────────────────
export const SegmentedWrapper = Styled(View)({
  flexDirection: 'row',
  borderRadius: 14,
  padding: 4,
  marginBottom: 20,
  borderWidth: 1,
});

export const SegmentTab = Styled(Pressable)({
  flex: 1,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  paddingVertical: 10,
  borderRadius: 10,
  gap: 6,
});

export const SegmentLabel = Styled(Text)({
  fontSize: 13,
  fontFamily: 'Inter_600SemiBold',
});

// ─── Options Card ─────────────────────────────────────────────────────────────
export const OptionsCard = Styled(View)({
  borderRadius: 20,
  padding: 16,
  marginBottom: 20,
  borderWidth: 1,
});

export const OptionsTitle = Styled(Text)({
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: 1.4,
  fontWeight: '600',
  marginBottom: 14,
});

export const OptionsGrid = Styled(View)({
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 8,
});

export const OptionChip = Styled(Pressable)({
  paddingHorizontal: 14,
  paddingVertical: 8,
  borderRadius: 10,
  borderWidth: 1.5,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
});

export const OptionChipText = Styled(Text)({
  fontSize: 13,
  fontFamily: 'Inter_500Medium',
});

// ─── Download Button ──────────────────────────────────────────────────────────
export const DownloadButton = Styled(Pressable)({
  borderRadius: 16,
  paddingVertical: 17,
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'row',
  gap: 10,
  marginBottom: 20,
});

export const DownloadButtonText = Styled(Text)({
  fontSize: 16,
  fontFamily: 'Inter_700Bold',
  letterSpacing: 0.2,
});

// ─── Info / Tips Card ─────────────────────────────────────────────────────────
export const TipsCard = Styled(View)({
  borderRadius: 16,
  padding: 16,
  borderWidth: 1,
  flexDirection: 'row',
  gap: 12,
  alignItems: 'flex-start',
  marginBottom: 8,
});

export const TipIconWrap = Styled(View)({
  width: 36,
  height: 36,
  borderRadius: 10,
  alignItems: 'center',
  justifyContent: 'center',
});

export const TipContent = Styled(View)({
  flex: 1,
});

export const TipTitle = Styled(Text)({
  fontSize: 13,
  fontFamily: 'Inter_600SemiBold',
  marginBottom: 2,
});

export const TipText = Styled(Text)({
  fontSize: 12,
  lineHeight: 18,
});

// ─── Progress / Status ────────────────────────────────────────────────────────
export const StatusCard = Styled(View)({
  borderRadius: 16,
  padding: 16,
  borderWidth: 1,
  marginBottom: 20,
});

export const StatusRow = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 10,
});

export const StatusLabel = Styled(Text)({
  fontSize: 13,
  fontFamily: 'Inter_500Medium',
});

export const StatusValue = Styled(Text)({
  fontSize: 13,
  fontFamily: 'Inter_600SemiBold',
});

export const ProgressTrack = Styled(View)({
  height: 6,
  borderRadius: 999,
  overflow: 'hidden',
});

export const ProgressFill = Styled(View)({
  height: 6,
  borderRadius: 999,
});
