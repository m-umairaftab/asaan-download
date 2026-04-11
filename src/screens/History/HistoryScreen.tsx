import { MOCK_DOWNLOADS } from '@/constants';
import { fonts, useTheme } from '@/theme';
import { FilterType } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Platform, StatusBar, Text, View } from 'react-native';

import {
  FilterChip,
  FilterChipText,
  FilterRow,
  Header,
  HeaderRow,
  HeaderSubtitle,
  HeaderTitle,
  ScreenRoot,
} from './HistoryScreen.styles';

import { HistoryList } from './components/HistoryList';
import { StatsBar } from './components/StatsBar';

export function HistoryScreen() {
  const { colors, isDark } = useTheme();
  // TODO: Replace with downloaded files from Redux/Backend later
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered =
    filter === 'all' ? MOCK_DOWNLOADS : MOCK_DOWNLOADS.filter(d => d.type === filter);

  const stats = {
    total: MOCK_DOWNLOADS.length,
    videos: MOCK_DOWNLOADS.filter(d => d.type === 'video').length,
    audio: MOCK_DOWNLOADS.filter(d => d.type === 'audio').length,
    playlists: MOCK_DOWNLOADS.filter(d => d.type === 'playlist').length,
  };

  const FILTERS: { key: FilterType; label: string; icon: string }[] = [
    { key: 'all', label: 'All', icon: 'apps' },
    { key: 'video', label: 'Video', icon: 'videocam' },
    { key: 'audio', label: 'Audio', icon: 'musical-notes' },
    { key: 'playlist', label: 'Playlist', icon: 'list' },
  ];

  return (
    <ScreenRoot style={{ backgroundColor: colors.background }}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
        translucent={Platform.OS === 'android'}
      />

      {/* Accent bar */}
      <View style={{ height: 4, backgroundColor: colors.primary, opacity: 0.9 }} />

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <Header>
        <HeaderRow>
          <View>
            <HeaderTitle style={{ color: colors.textPrimary }}>My Downloads</HeaderTitle>
            <HeaderSubtitle style={{ color: colors.textMuted }}>
              {MOCK_DOWNLOADS.length} files • Local storage
            </HeaderSubtitle>
          </View>

          <View
            style={{
              backgroundColor: colors.errorBg,
              borderWidth: 1,
              borderColor: colors.errorBorder,
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 6,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <Ionicons name="trash-outline" size={13} color={colors.error} />
            <Text style={{ fontFamily: fonts.semibold, fontSize: 11, color: colors.error }}>
              Clear All
            </Text>
          </View>
        </HeaderRow>
      </Header>

      {/* ── Stats Row ────────────────────────────────────────────────────────── */}
      <StatsBar {...stats} />

      {/* ── Filter Chips ──────────────────────────────────────────────────────── */}
      <FilterRow>
        {FILTERS.map(f => {
          const isActive = f.key === filter;
          return (
            <FilterChip
              key={f.key}
              onPress={() => setFilter(f.key)}
              style={{
                backgroundColor: isActive ? colors.primary : colors.surface,
                borderColor: isActive ? colors.primary : colors.border,
              }}
            >
              <Ionicons
                name={f.icon as any}
                size={12}
                color={isActive ? '#fff' : colors.textMuted}
              />
              <FilterChipText style={{ color: isActive ? '#fff' : colors.textSecondary }}>
                {f.label}
              </FilterChipText>
            </FilterChip>
          );
        })}
      </FilterRow>

      {/* ── List ──────────────────────────────────────────────────────────────── */}
      <HistoryList data={filtered} />
    </ScreenRoot>
  );
}
