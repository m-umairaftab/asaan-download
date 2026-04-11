import { useTheme } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  OptionChip,
  OptionChipText,
  OptionsCard,
  OptionsGrid,
  OptionsTitle,
} from '../DownloaderScreen.styles';

interface Option {
  label: string;
  value: string;
}

interface OptionsPickerProps {
  title: string;
  options: Option[];
  selectedValue: string;
  onSelect: (val: string) => void;
}

export function OptionsPicker({ title, options, selectedValue, onSelect }: OptionsPickerProps) {
  const { colors } = useTheme();

  return (
    <OptionsCard style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
      <OptionsTitle style={{ color: colors.textMuted }}>{title}</OptionsTitle>
      <OptionsGrid>
        {options.map(opt => {
          const isSelected = opt.value === selectedValue;
          return (
            <OptionChip
              key={opt.value}
              onPress={() => onSelect(opt.value)}
              style={{
                backgroundColor: isSelected ? colors.primaryBgSubtle : colors.backgroundSubtle,
                borderColor: isSelected ? colors.primary : colors.border,
              }}
            >
              {isSelected && <Ionicons name="checkmark-circle" size={13} color={colors.primary} />}
              <OptionChipText
                style={{ color: isSelected ? colors.primaryText : colors.textSecondary }}
              >
                {opt.label}
              </OptionChipText>
            </OptionChip>
          );
        })}
      </OptionsGrid>
    </OptionsCard>
  );
}
