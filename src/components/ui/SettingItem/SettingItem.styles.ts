import { Pressable, Text, View } from 'react-native';
import Styled from 'styled-components/native';

export const SettingRow = Styled(Pressable)({
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 16,
  paddingVertical: 14,
  gap: 14,
});

export const SettingRowDivider = Styled(View)({
  height: 1,
  marginLeft: 58,
});

export const SettingIconWrap = Styled(View)({
  width: 36,
  height: 36,
  borderRadius: 10,
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
});

export const SettingContent = Styled(View)({
  flex: 1,
  gap: 1,
});

export const SettingTitle = Styled(Text)({
  fontSize: 14,
  fontFamily: 'Inter_500Medium',
});

export const SettingSubtitle = Styled(Text)({
  fontSize: 12,
  fontFamily: 'Inter_400Regular',
});

export const SettingRight = Styled(View)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
});

export const SettingValue = Styled(Text)({
  fontSize: 13,
  fontFamily: 'Inter_400Regular',
});
