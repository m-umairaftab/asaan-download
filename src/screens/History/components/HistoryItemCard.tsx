import { useTheme } from '@/theme';
import { DownloadItem, FileType } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  ActionBtn,
  ItemActions,
  ItemCard,
  ItemContent,
  ItemMeta,
  ItemThumbnail,
  ItemTitle,
  MetaBadge,
  MetaBadgeText,
  MetaDot,
  MetaText,
} from '../HistoryScreen.styles';

const TYPE_CONFIG: Record<FileType, { icon: string; colorKey: string }> = {
  video: { icon: 'videocam', colorKey: 'primary' },
  audio: { icon: 'musical-notes', colorKey: 'success' },
  playlist: { icon: 'list', colorKey: 'warning' },
};

export function HistoryItemCard({ item }: { item: DownloadItem }) {
  const { colors, isDark } = useTheme();

  const getTypeColor = (type: FileType) => {
    if (type === 'video') return colors.primary;
    if (type === 'audio') return colors.success;
    return colors.warning;
  };

  const getTypeBg = (type: FileType) => {
    if (type === 'video') return colors.primaryBg;
    if (type === 'audio') return colors.successBg;
    return colors.warningBg;
  };

  const typeColor = getTypeColor(item.type);
  const typeBg = getTypeBg(item.type);

  return (
    <ItemCard
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: isDark ? 0.2 : 0.06,
        shadowRadius: 8,
        elevation: 2,
      }}
    >
      <ItemThumbnail style={{ backgroundColor: typeBg }}>
        <Ionicons name={TYPE_CONFIG[item.type].icon as any} size={24} color={typeColor} />
      </ItemThumbnail>

      <ItemContent>
        <ItemTitle numberOfLines={2} style={{ color: colors.textPrimary }}>
          {item.title}
        </ItemTitle>

        <ItemMeta>
          <MetaBadge style={{ backgroundColor: typeBg }}>
            <MetaBadgeText style={{ color: typeColor }}>{item.type}</MetaBadgeText>
          </MetaBadge>
          <MetaDot style={{ backgroundColor: colors.textMuted }} />
          <MetaText style={{ color: colors.textMuted }}>{item.format}</MetaText>
          <MetaDot style={{ backgroundColor: colors.textMuted }} />
          <MetaText style={{ color: colors.textMuted }}>{item.quality}</MetaText>
        </ItemMeta>

        <ItemMeta style={{ marginTop: 2 }}>
          <Ionicons name="folder-outline" size={11} color={colors.textMuted} />
          <MetaText style={{ color: colors.textMuted }}>{item.size}</MetaText>
          <MetaDot style={{ backgroundColor: colors.textMuted }} />
          <Ionicons name="time-outline" size={11} color={colors.textMuted} />
          <MetaText style={{ color: colors.textMuted }}>{item.date}</MetaText>
        </ItemMeta>
      </ItemContent>

      <ItemActions>
        <ActionBtn style={{ backgroundColor: colors.primaryBgSubtle }}>
          <Ionicons name="share-outline" size={16} color={colors.primary} />
        </ActionBtn>
        <ActionBtn style={{ backgroundColor: colors.errorBg }}>
          <Ionicons name="trash-outline" size={16} color={colors.error} />
        </ActionBtn>
      </ItemActions>
    </ItemCard>
  );
}
