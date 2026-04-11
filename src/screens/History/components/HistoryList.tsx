import { fonts, useTheme } from '@/theme';
import { DownloadItem } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView } from 'react-native';
import {
  EmptyIcon,
  EmptySubtitle,
  EmptyTitle,
  EmptyWrap,
  ListContent,
} from '../HistoryScreen.styles';
import { HistoryItemCard } from './HistoryItemCard';

interface HistoryListProps {
  data: DownloadItem[];
}

export function HistoryList({ data }: HistoryListProps) {
  const { colors } = useTheme();

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <ListContent>
        {data.length === 0 ? (
          <EmptyWrap>
            <EmptyIcon style={{ backgroundColor: colors.primaryBgSubtle }}>
              <Ionicons name="cloud-download-outline" size={36} color={colors.primary} />
            </EmptyIcon>
            <EmptyTitle style={{ fontFamily: fonts.bold, color: colors.textPrimary }}>
              No downloads yet
            </EmptyTitle>
            <EmptySubtitle style={{ color: colors.textMuted }}>
              Head to the Downloader tab, paste a URL, and your files will appear here.
            </EmptySubtitle>
          </EmptyWrap>
        ) : (
          data.map(item => <HistoryItemCard key={item.id} item={item} />)
        )}
      </ListContent>
    </ScrollView>
  );
}
