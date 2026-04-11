import { useTheme } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import {
  SettingContent,
  SettingIconWrap,
  SettingRow,
  SettingRowDivider,
  SettingSubtitle,
  SettingTitle,
  SettingValue,
} from './SettingItem.styles';

export interface SettingItemProps {
  icon: string;
  iconColor: string;
  iconBg: string;
  title: string;
  subtitle?: string;
  value?: string;
  showArrow?: boolean;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  divider?: boolean;
  dividerColor?: string;
}

export function SettingItem({
  icon,
  iconColor,
  iconBg,
  title,
  subtitle,
  value,
  showArrow = true,
  onPress,
  rightElement,
  divider = true,
  dividerColor,
}: SettingItemProps) {
  const { colors } = useTheme();

  return (
    <>
      <SettingRow onPress={onPress} style={{ opacity: onPress ? 1 : 0.85 }}>
        <SettingIconWrap style={{ backgroundColor: iconBg }}>
          <Ionicons name={icon as any} size={18} color={iconColor} />
        </SettingIconWrap>
        <SettingContent>
          <SettingTitle style={{ color: colors.textPrimary }}>{title}</SettingTitle>
          {subtitle && (
            <SettingSubtitle style={{ color: colors.textMuted }}>{subtitle}</SettingSubtitle>
          )}
        </SettingContent>
        {rightElement ?? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            {value && <SettingValue style={{ color: colors.textMuted }}>{value}</SettingValue>}
            {showArrow && <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />}
          </View>
        )}
      </SettingRow>
      {divider && <SettingRowDivider style={{ backgroundColor: dividerColor ?? colors.border }} />}
    </>
  );
}
