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

export const HeaderRow = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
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

// ─── Filter Row ───────────────────────────────────────────────────────────────
export const FilterRow = Styled(View)({
  flexDirection: 'row',
  paddingHorizontal: 20,
  gap: 8,
  marginBottom: 16,
});

export const FilterChip = Styled(Pressable)({
  paddingHorizontal: 14,
  paddingVertical: 7,
  borderRadius: 10,
  borderWidth: 1.5,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 5,
});

export const FilterChipText = Styled(Text)({
  fontSize: 12,
  fontFamily: 'Inter_600SemiBold',
});

// ─── List ─────────────────────────────────────────────────────────────────────
export const ListContent = Styled(View)({
  paddingHorizontal: 20,
  paddingBottom: 40,
  gap: 10,
});

// ─── Download Item Card ───────────────────────────────────────────────────────
export const ItemCard = Styled(Pressable)({
  borderRadius: 18,
  padding: 14,
  borderWidth: 1,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
});

export const ItemThumbnail = Styled(View)({
  width: 56,
  height: 56,
  borderRadius: 12,
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
});

export const ItemContent = Styled(View)({
  flex: 1,
  gap: 2,
});

export const ItemTitle = Styled(Text)({
  fontSize: 13,
  fontFamily: 'Inter_600SemiBold',
  numberOfLines: 2,
});

export const ItemMeta = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
  marginTop: 4,
});

export const MetaBadge = Styled(View)({
  paddingHorizontal: 7,
  paddingVertical: 2,
  borderRadius: 6,
});

export const MetaBadgeText = Styled(Text)({
  fontSize: 10,
  fontFamily: 'Inter_600SemiBold',
  textTransform: 'uppercase',
  letterSpacing: 0.5,
});

export const MetaDot = Styled(View)({
  width: 3,
  height: 3,
  borderRadius: 999,
});

export const MetaText = Styled(Text)({
  fontSize: 11,
  fontFamily: 'Inter_400Regular',
});

export const ItemActions = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 4,
});

export const ActionBtn = Styled(Pressable)({
  width: 34,
  height: 34,
  borderRadius: 10,
  alignItems: 'center',
  justifyContent: 'center',
});

// ─── Empty State ──────────────────────────────────────────────────────────────
export const EmptyWrap = Styled(View)({
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: 40,
  gap: 12,
});

export const EmptyIcon = Styled(View)({
  width: 80,
  height: 80,
  borderRadius: 24,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 4,
});

export const EmptyTitle = Styled(Text)({
  fontSize: 18,
  textAlign: 'center',
});

export const EmptySubtitle = Styled(Text)({
  fontSize: 13,
  textAlign: 'center',
  lineHeight: 20,
});

// ─── Stats Bar ────────────────────────────────────────────────────────────────
export const StatsBar = Styled(View)({
  flexDirection: 'row',
  marginHorizontal: 20,
  marginBottom: 16,
  borderRadius: 14,
  padding: 14,
  borderWidth: 1,
  gap: 0,
});

export const StatItem = Styled(View)({
  flex: 1,
  alignItems: 'center',
  gap: 2,
});

export const StatValue = Styled(Text)({
  fontSize: 20,
  fontFamily: 'Inter_700Bold',
});

export const StatLabel = Styled(Text)({
  fontSize: 10,
  fontFamily: 'Inter_400Regular',
  textTransform: 'uppercase',
  letterSpacing: 0.8,
});

export const StatDivider = Styled(View)({
  width: 1,
  alignSelf: 'stretch',
  marginVertical: 2,
});
