import { useTheme } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import {
  ClearButton,
  InputCard,
  InputLabel,
  InputRow,
  PasteButton,
  UrlInput,
} from '../DownloaderScreen.styles';

import * as Clipboard from 'expo-clipboard';

interface URLInputCardProps {
  url: string;
  setUrl: (val: string) => void;
  onSubmit: () => void;
}

export function URLInputCard({ url, setUrl, onSubmit }: URLInputCardProps) {
  const { colors, isDark } = useTheme();

  const handlePaste = async () => {
    try {
      const text = await Clipboard.getStringAsync();
      if (text) {
        setUrl(text.trim());
      }
    } catch {
      // Clipboard unavailable — ignore silently
    }
  };

  return (
    <InputCard
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: isDark ? 0.15 : 0.08,
        shadowRadius: 12,
        elevation: 4,
      }}
    >
      <InputLabel style={{ color: colors.textMuted }}>Video / Playlist URL</InputLabel>

      <InputRow
        style={{
          borderColor: url.length > 0 ? colors.primaryBorder : colors.border,
          backgroundColor: colors.backgroundSubtle,
        }}
      >
        <View style={{ paddingLeft: 14, paddingTop: 1 }}>
          <Ionicons
            name="link"
            size={16}
            color={url.length > 0 ? colors.primary : colors.textMuted}
          />
        </View>

        <UrlInput
          value={url}
          onChangeText={setUrl}
          placeholder="https://www.youtube.com/watch?v=..."
          placeholderTextColor={colors.textMuted}
          style={{ color: colors.textPrimary }}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          returnKeyType="done"
          onSubmitEditing={onSubmit}
          selectionColor={colors.primary}
        />

        {url.length > 0 ? (
          <ClearButton onPress={() => setUrl('')}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </ClearButton>
        ) : (
          <PasteButton
            onPress={handlePaste}
            style={{ borderLeftWidth: 1, borderLeftColor: colors.border }}
          >
            <Ionicons name="clipboard-outline" size={16} color={colors.primary} />
          </PasteButton>
        )}
      </InputRow>
    </InputCard>
  );
}
