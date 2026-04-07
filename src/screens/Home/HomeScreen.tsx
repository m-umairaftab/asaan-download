import { useLanguage } from '@/hooks';
import { ThemeMode, fonts, useTheme } from '@/theme';
import { clamp } from '@/utils/math';
import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Platform, StatusBar, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ActionPill,
  ActionPillLabel,
  DividerDot,
  DividerRow,
  IconCircleButton,
  LanguageOption,
  LogoCard,
  LogoImage,
  MainContent,
  ModalBackdrop,
  ModalCard,
  ModalHeading,
  OptionHint,
  ScreenRoot,
  SubtitleText,
  TitleText,
  TopAccentBar,
  TopControls,
  UnderDevBadge,
  UnderDevDot,
  VersionText,
  WelcomeText,
} from './HomeScreen.styles';

export function HomeScreen() {
  const { colors, isDark, toggleTheme, themePreference, scriptFont } = useTheme();
  const { currentLanguage, currentConfig, changeLanguage, languageOptions } = useLanguage();
  const { t } = useTranslation();
  const isUrdu = currentLanguage === 'ur';
  const insets = useSafeAreaInsets();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const responsive = useMemo(() => {
    const scale = Math.min(screenWidth / 390, screenHeight / 844);
    const compactHeight = screenHeight < 760;
    const logoSize = clamp(Math.round(144 * scale), 116, 156);
    const titleFontSize = clamp(Math.round(34 * scale), 28, 36);

    return {
      topControlsRight: clamp(Math.round(screenWidth * 0.05), 12, 22),
      topPillVerticalPadding: isUrdu ? 8 : 6,
      topPillHorizontalPadding: isUrdu ? 14 : 12,
      topPillLabelFontSize: isUrdu ? 11 : 10,
      topPillLabelLineHeight: isUrdu ? 22 : 16,
      contentPaddingHorizontal: clamp(Math.round(screenWidth * 0.06), 16, 28),
      logoSize,
      logoRadius: Math.round(logoSize / 6),
      logoImageSize: clamp(Math.round(96 * scale), 76, 110),
      logoMarginBottom: compactHeight ? 20 : 32,
      textBlockPaddingHorizontal: isUrdu ? 8 : 0,
      welcomeLineHeight: isUrdu
        ? clamp(Math.round(28 * scale), 22, 30)
        : clamp(Math.round(18 * scale), 16, 20),
      titleFontSize,
      titleLineHeight: isUrdu
        ? clamp(Math.round(titleFontSize * 1.6), 46, 62)
        : clamp(Math.round(42 * scale), 34, 44),
      titleMarginBottom: compactHeight ? 6 : 10,
      urduFontSize: clamp(Math.round(19 * scale), 16, 21),
      urduLineHeight: clamp(Math.round(64 * scale), 52, 72),
      subtitleLineHeight: isUrdu
        ? clamp(Math.round(30 * scale), 24, 34)
        : clamp(Math.round(18 * scale), 16, 20),
      dividerVerticalSpacing: compactHeight ? 20 : 28,
      underDevPaddingVertical: isUrdu ? 10 : 8,
      underDevPaddingHorizontal: isUrdu ? 18 : 16,
      underDevFontSize: isUrdu ? 13 : 11,
      underDevLineHeight: isUrdu
        ? clamp(Math.round(30 * scale), 24, 34)
        : clamp(Math.round(16 * scale), 14, 18),
      underDevLetterSpacing: isUrdu ? 0 : 1,
      versionBottom: compactHeight ? 24 : 40,
    };
  }, [isUrdu, screenHeight, screenWidth]);

  const [showLangPicker, setShowLangPicker] = useState(false);

  return (
    <ScreenRoot style={{ backgroundColor: colors.background }}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
        translucent={Platform.OS === 'android'}
      />

      <TopControls style={{ top: insets.top + 8, right: responsive.topControlsRight }}>
        <ActionPill
          onPress={() => setShowLangPicker(true)}
          style={{
            backgroundColor: colors.primaryBgSubtle,
            borderWidth: 1,
            borderColor: colors.primaryBorder,
            paddingHorizontal: responsive.topPillHorizontalPadding,
            paddingVertical: responsive.topPillVerticalPadding,
          }}
        >
          <Ionicons name="language-outline" size={14} color={colors.primary} />
          <ActionPillLabel
            style={{
              fontFamily: currentConfig.fontFamily ?? fonts.medium,
              color: colors.primaryText,
              fontSize: responsive.topPillLabelFontSize,
              lineHeight: responsive.topPillLabelLineHeight,
              paddingHorizontal: isUrdu ? 2 : 0,
              writingDirection: isUrdu ? 'rtl' : 'ltr',
            }}
          >
            {currentConfig.nativeLabel}
          </ActionPillLabel>
        </ActionPill>

        <IconCircleButton
          onPress={toggleTheme}
          style={{
            backgroundColor: colors.primaryBgSubtle,
            borderWidth: 1,
            borderColor: colors.primaryBorder,
          }}
        >
          <Ionicons
            name={
              themePreference === ThemeMode.System
                ? 'phone-portrait-outline'
                : isDark
                  ? 'sunny'
                  : 'moon'
            }
            size={17}
            color={colors.primary}
          />
        </IconCircleButton>
      </TopControls>

      <Modal
        visible={showLangPicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLangPicker(false)}
      >
        <ModalBackdrop
          style={{ backgroundColor: colors.overlay }}
          onPress={() => setShowLangPicker(false)}
        >
          <ModalCard
            style={{
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.15,
              shadowRadius: 20,
              elevation: 10,
            }}
          >
            <ModalHeading style={{ fontFamily: fonts.medium, color: colors.textMuted }}>
              {t('home.selectLang')}
            </ModalHeading>

            {languageOptions.map(lang => {
              const isSelected = lang.code === currentLanguage;
              return (
                <LanguageOption
                  key={lang.code}
                  onPress={() => {
                    setShowLangPicker(false);
                    changeLanguage(lang.code);
                  }}
                  style={{ backgroundColor: isSelected ? colors.primaryBgSubtle : 'transparent' }}
                >
                  <View>
                    <Text
                      style={{
                        fontFamily: lang.fontFamily ?? fonts.semibold,
                        color: isSelected ? colors.primary : colors.textPrimary,
                        fontSize: lang.code === 'ur' ? 17 : 15,
                        lineHeight: lang.code === 'ur' ? 34 : 22,
                        writingDirection: lang.code === 'ur' ? 'rtl' : 'ltr',
                        paddingHorizontal: lang.code === 'ur' ? 2 : 0,
                      }}
                    >
                      {lang.nativeLabel}
                    </Text>
                    {lang.code !== 'en' && (
                      <OptionHint style={{ fontFamily: fonts.regular, color: colors.textMuted }}>
                        {lang.label}
                      </OptionHint>
                    )}
                  </View>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
                  )}
                </LanguageOption>
              );
            })}
          </ModalCard>
        </ModalBackdrop>
      </Modal>

      <MainContent style={{ paddingHorizontal: responsive.contentPaddingHorizontal }}>
        <TopAccentBar style={{ backgroundColor: colors.primary }} />

        <LogoCard
          style={{
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.primaryBorder,
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 12,
            elevation: 6,
            width: responsive.logoSize,
            height: responsive.logoSize,
            borderRadius: responsive.logoRadius,
            marginBottom: responsive.logoMarginBottom,
          }}
        >
          <LogoImage
            source={require('../../../assets/images/asaan_dealing.png')}
            resizeMode="contain"
            style={{ width: responsive.logoImageSize, height: responsive.logoImageSize }}
          />
        </LogoCard>

        <WelcomeText
          style={{
            fontFamily: scriptFont,
            color: colors.textSecondary,
            lineHeight: responsive.welcomeLineHeight,
            textAlign: 'center',
            writingDirection: isUrdu ? 'rtl' : 'ltr',
            alignSelf: 'stretch',
            paddingHorizontal: responsive.textBlockPaddingHorizontal,
          }}
        >
          {t('home.welcomeTo')}
        </WelcomeText>

        <TitleText
          style={{
            fontFamily: scriptFont,
            color: colors.textPrimary,
            fontSize: responsive.titleFontSize,
            lineHeight: responsive.titleLineHeight,
            marginBottom: responsive.titleMarginBottom,
            writingDirection: isUrdu ? 'rtl' : 'ltr',
            alignSelf: 'stretch',
            paddingHorizontal: responsive.textBlockPaddingHorizontal,
          }}
        >
          {t('home.title')}
        </TitleText>

        <Text
          style={{
            fontFamily: fonts.urdu,
            color: colors.primary,
            fontSize: responsive.urduFontSize,
            textAlign: 'center',
            writingDirection: 'rtl',
            lineHeight: responsive.urduLineHeight,
            alignSelf: 'stretch',
            paddingHorizontal: 12,
            paddingVertical: 8,
          }}
        >
          {t('home.tagline')}
        </Text>

        <SubtitleText
          style={{
            fontFamily: scriptFont,
            color: colors.textMuted,
            lineHeight: responsive.subtitleLineHeight,
            writingDirection: isUrdu ? 'rtl' : 'ltr',
            alignSelf: 'stretch',
            paddingHorizontal: responsive.textBlockPaddingHorizontal,
          }}
        >
          {t('home.subtitle')}
        </SubtitleText>

        <DividerRow style={{ marginVertical: responsive.dividerVerticalSpacing }}>
          <View style={{ height: 1, backgroundColor: colors.border, flex: 1, maxWidth: 60 }} />
          <DividerDot style={{ backgroundColor: colors.primary }} />
          <View style={{ height: 1, backgroundColor: colors.border, flex: 1, maxWidth: 60 }} />
        </DividerRow>

        <UnderDevBadge
          style={{
            backgroundColor: colors.primaryBgSubtle,
            borderWidth: 1,
            borderColor: colors.primaryBorder,
            paddingHorizontal: responsive.underDevPaddingHorizontal,
            paddingVertical: responsive.underDevPaddingVertical,
          }}
        >
          <UnderDevDot style={{ backgroundColor: colors.primary }} />
          <Text
            style={{
              fontFamily: scriptFont,
              color: colors.primaryText,
              fontSize: responsive.underDevFontSize,
              lineHeight: responsive.underDevLineHeight,
              textTransform: isUrdu ? 'none' : 'uppercase',
              letterSpacing: responsive.underDevLetterSpacing,
              writingDirection: isUrdu ? 'rtl' : 'ltr',
            }}
          >
            {t('home.underDev')}
          </Text>
        </UnderDevBadge>

        <VersionText
          style={{
            fontFamily: fonts.regular,
            color: colors.textMuted,
            bottom: responsive.versionBottom,
          }}
        >
          v1.0.0
        </VersionText>
      </MainContent>
    </ScreenRoot>
  );
}
