import { fonts, useTheme } from '@/theme';
import React from 'react';
import {
  StatDivider,
  StatItem,
  StatLabel,
  StatsBar as StyledStatsBar,
  StatValue,
} from '../HistoryScreen.styles';

interface StatsBarProps {
  total: number;
  videos: number;
  audio: number;
  playlists: number;
}

export function StatsBar({ total, videos, audio, playlists }: StatsBarProps) {
  const { colors } = useTheme();

  return (
    <StyledStatsBar style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
      <StatItem>
        <StatValue style={{ fontFamily: fonts.bold, color: colors.textPrimary }}>{total}</StatValue>
        <StatLabel style={{ color: colors.textMuted }}>Total</StatLabel>
      </StatItem>
      <StatDivider style={{ backgroundColor: colors.border }} />
      <StatItem>
        <StatValue style={{ fontFamily: fonts.bold, color: colors.primary }}>{videos}</StatValue>
        <StatLabel style={{ color: colors.textMuted }}>Videos</StatLabel>
      </StatItem>
      <StatDivider style={{ backgroundColor: colors.border }} />
      <StatItem>
        <StatValue style={{ fontFamily: fonts.bold, color: colors.success }}>{audio}</StatValue>
        <StatLabel style={{ color: colors.textMuted }}>Audio</StatLabel>
      </StatItem>
      <StatDivider style={{ backgroundColor: colors.border }} />
      <StatItem>
        <StatValue style={{ fontFamily: fonts.bold, color: colors.warning }}>{playlists}</StatValue>
        <StatLabel style={{ color: colors.textMuted }}>Playlists</StatLabel>
      </StatItem>
    </StyledStatsBar>
  );
}
