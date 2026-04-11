import { useTheme } from '@/theme';
import React, { useRef } from 'react';
import { Animated } from 'react-native';
import { ToggleThumb, ToggleTrack } from './Toggle.styles';

interface ToggleProps {
  value: boolean;
  onToggle: () => void;
}

export function Toggle({ value, onToggle }: ToggleProps) {
  const { colors } = useTheme();
  const slide = useRef(new Animated.Value(value ? 1 : 0)).current;

  const handlePress = () => {
    Animated.spring(slide, {
      toValue: value ? 0 : 1,
      useNativeDriver: true,
      bounciness: 5,
    }).start();
    onToggle();
  };

  const translateX = slide.interpolate({ inputRange: [0, 1], outputRange: [0, 18] });

  return (
    <ToggleTrack
      // @ts-ignore
      onPress={handlePress}
      style={{ backgroundColor: value ? colors.primary : colors.neutral6 }}
    >
      <Animated.View style={{ transform: [{ translateX }] }}>
        <ToggleThumb />
      </Animated.View>
    </ToggleTrack>
  );
}
