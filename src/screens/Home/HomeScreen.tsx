import { useLanguage } from '@/hooks';
import { ThemeMode, fonts, useTheme } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Platform, StatusBar, Text, View } from 'react-native';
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

  const [showLangPicker, setShowLangPicker] = useState(false);

  return (
    <ScreenRoot style={{ backgroundColor: colors.background }}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
        translucent={Platform.OS === 'android'}
      />

      <TopControls>
        <ActionPill
          onPress={() => setShowLangPicker(true)}
          style={{
            backgroundColor: colors.primaryBgSubtle,
            borderWidth: 1,
            borderColor: colors.primaryBorder,
          }}
        >
          <Ionicons name="language-outline" size={14} color={colors.primary} />
          <ActionPillLabel
            style={{
              fontFamily: currentConfig.fontFamily ?? fonts.medium,
              color: colors.primaryText,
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
            style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }}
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
                        lineHeight: lang.code === 'ur' ? 48 : 22,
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

      <MainContent>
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
          }}
        >
          <LogoImage
            source={require('../../../assets/images/asaan_dealing.png')}
            resizeMode="contain"
          />
        </LogoCard>

        <WelcomeText
          style={{
            fontFamily: scriptFont,
            color: colors.textSecondary,
            lineHeight: 18,
            textAlign: 'center',
          }}
        >
          {t('home.welcomeTo')}
        </WelcomeText>

        <TitleText
          style={{
            fontFamily: scriptFont,
            color: colors.textPrimary,
            lineHeight: 42,
          }}
        >
          {t('home.title')}
        </TitleText>

        <Text
          style={{
            fontFamily: fonts.urdu,
            color: colors.primary,
            fontSize: 19,
            textAlign: 'center',
            writingDirection: 'rtl',
            lineHeight: 72,
            paddingVertical: 8,
          }}
        >
          {t('home.tagline')}
        </Text>

        <SubtitleText
          style={{
            fontFamily: scriptFont,
            color: colors.textMuted,
            lineHeight: 18,
          }}
        >
          {t('home.subtitle')}
        </SubtitleText>

        <DividerRow>
          <View style={{ height: 1, backgroundColor: colors.border, flex: 1, maxWidth: 60 }} />
          <DividerDot style={{ backgroundColor: colors.primary }} />
          <View style={{ height: 1, backgroundColor: colors.border, flex: 1, maxWidth: 60 }} />
        </DividerRow>

        <UnderDevBadge
          style={{
            backgroundColor: colors.primaryBgSubtle,
            borderWidth: 1,
            borderColor: colors.primaryBorder,
          }}
        >
          <UnderDevDot style={{ backgroundColor: colors.primary }} />
          <Text
            style={{
              fontFamily: scriptFont,
              color: colors.primaryText,
              fontSize: 11,
              lineHeight: 16,
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            {t('home.underDev')}
          </Text>
        </UnderDevBadge>

        <VersionText style={{ fontFamily: fonts.regular, color: colors.textMuted }}>
          v1.0.0
        </VersionText>
      </MainContent>
    </ScreenRoot>
  );
}
