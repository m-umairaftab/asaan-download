import { useTheme } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import React, { useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import { DownloadButtonText } from '../DownloaderScreen.styles';

interface DownloadCTAProps {
  label: string;
  isUrlValid: boolean;
  downloading: boolean;
  onDownload: () => void;
}

export function DownloadCTA({ label, isUrlValid, downloading, onDownload }: DownloadCTAProps) {
  const { colors } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={onDownload}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={!isUrlValid || downloading}
        style={{
          borderRadius: 16,
          paddingVertical: 17,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 10,
          marginBottom: 20,
          backgroundColor: isUrlValid && !downloading ? colors.primary : colors.primaryBg,
          opacity: isUrlValid && !downloading ? 1 : 0.7,
          shadowColor: colors.primary,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: isUrlValid ? 0.4 : 0,
          shadowRadius: 14,
          elevation: isUrlValid ? 8 : 0,
        }}
      >
        <Ionicons
          name={downloading ? 'hourglass-outline' : 'cloud-download'}
          size={20}
          color="#fff"
        />
        <DownloadButtonText style={{ color: '#fff' }}>
          {downloading ? 'Downloading…' : `Download ${label}`}
        </DownloadButtonText>
      </Pressable>
    </Animated.View>
  );
}
