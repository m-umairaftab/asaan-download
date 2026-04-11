import { MODE_CONFIG } from '@/constants';
import { useTheme } from '@/theme';
import { DownloadMode } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { SegmentLabel, SegmentTab, SegmentedWrapper } from '../DownloaderScreen.styles';

interface ModeTabsProps {
  mode: DownloadMode;
  onModeChange: (mode: DownloadMode) => void;
}

export function ModeTabs({ mode, onModeChange }: ModeTabsProps) {
  const { colors } = useTheme();

  return (
    <SegmentedWrapper
      style={{ backgroundColor: colors.backgroundSubtle, borderColor: colors.border }}
    >
      {(Object.keys(MODE_CONFIG) as DownloadMode[]).map(m => {
        const isActive = m === mode;
        return (
          <SegmentTab
            key={m}
            onPress={() => onModeChange(m)}
            style={{
              backgroundColor: isActive ? colors.primary : 'transparent',
              shadowColor: isActive ? colors.primary : 'transparent',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: isActive ? 0.35 : 0,
              shadowRadius: 6,
              elevation: isActive ? 4 : 0,
            }}
          >
            <Ionicons
              name={MODE_CONFIG[m].icon as any}
              size={15}
              color={isActive ? '#fff' : colors.textMuted}
            />
            <SegmentLabel style={{ color: isActive ? '#fff' : colors.textMuted }}>
              {MODE_CONFIG[m].label}
            </SegmentLabel>
          </SegmentTab>
        );
      })}
    </SegmentedWrapper>
  );
}
