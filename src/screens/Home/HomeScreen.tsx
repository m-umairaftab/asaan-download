/**
 * HomeScreen.tsx
 *
 * ── Styling rule (ONE clear approach) ────────────────────────────────────────
 *  className  → static design tokens: spacing, sizing, layout, border-radius,
 *               static font sizes defined in tailwind.config.js
 *               (these are compile-time — NativeWind resolves them to StyleSheet)
 *
 *  style      → ONLY dynamic runtime values that NativeWind cannot resolve:
 *               • colors.*    (light/dark switch at runtime)
 *               • scriptFont  (changes when user switches language)
 *               • lineHeight for Nastaliq (language-dependent)
 *
 *  fontFamily → always fonts.xxx from @/theme — never a hardcoded string
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { fonts } from '@/theme';
import { useTheme } from '@/theme';
import { useLanguage } from '@/hooks';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Modal, Platform, Pressable, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function HomeScreen() {
  const { colors, isDark, toggleTheme, scriptFont, isRTL } = useTheme();
  const { currentLanguage, currentConfig, changeLanguage, languageOptions } = useLanguage();
  const { t } = useTranslation();

  const [showLangPicker, setShowLangPicker] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
        translucent={Platform.OS === 'android'}
      />

      {/* ── Top-right controls ────────────────────────────────────────────── */}
      <View className="absolute top-12 right-5 z-10 flex-row gap-2 items-center">

        {/* Language picker button */}
        <Pressable
          onPress={() => setShowLangPicker(true)}
          className="flex-row items-center gap-1 rounded-full px-3 py-1.5"
          style={{ backgroundColor: colors.primaryBgSubtle, borderWidth: 1, borderColor: colors.primaryBorder }}
        >
          <Ionicons name="language-outline" size={14} color={colors.primary} />
          <Text
            className="text-xs"
            style={{ fontFamily: currentConfig.fontFamily ?? fonts.medium, color: colors.primaryText }}
          >
            {currentConfig.nativeLabel}
          </Text>
        </Pressable>

        {/* Theme toggle */}
        <Pressable
          onPress={toggleTheme}
          className="w-9 h-9 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.primaryBgSubtle, borderWidth: 1, borderColor: colors.primaryBorder }}
        >
          <Ionicons name={isDark ? 'sunny' : 'moon'} size={17} color={colors.primary} />
        </Pressable>
      </View>

      {/* ── Language Picker Modal ─────────────────────────────────────────── */}
      <Modal
        visible={showLangPicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLangPicker(false)}
      >
        <Pressable
          className="flex-1 justify-center items-center"
          style={{ backgroundColor: colors.overlay }}
          onPress={() => setShowLangPicker(false)}
        >
          <Pressable
            className="rounded-2xl p-2 min-w-[240px]"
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
            {/* Modal heading */}
            <Text
              className="text-xs uppercase tracking-widest px-3 pt-2 pb-1.5"
              style={{ fontFamily: fonts.medium, color: colors.textMuted }}
            >
              {t('home.selectLang')}
            </Text>

            {languageOptions.map((lang) => {
              const isSelected = lang.code === currentLanguage;
              return (
                <Pressable
                  key={lang.code}
                  onPress={() => { setShowLangPicker(false); changeLanguage(lang.code); }}
                  className="flex-row items-center justify-between px-3 py-3 rounded-xl mb-0.5"
                  style={{ backgroundColor: isSelected ? colors.primaryBgSubtle : 'transparent' }}
                >
                  <View>
                    {/* Native label — font from langConfig */}
                    <Text
                      style={{
                        fontFamily: lang.fontFamily ?? fonts.semibold,
                        color: isSelected ? colors.primary : colors.textPrimary,
                        fontSize: lang.code === 'ur' ? 17 : 15,
                        // Nastaliq descenders are very deep — give them room
                        lineHeight: lang.code === 'ur' ? 48 : 22,
                      }}
                    >
                      {lang.nativeLabel}
                    </Text>
                    {lang.code !== 'en' && (
                      <Text
                        className="text-xs"
                        style={{ fontFamily: fonts.regular, color: colors.textMuted }}
                      >
                        {lang.label}
                      </Text>
                    )}
                  </View>
                  {isSelected && <Ionicons name="checkmark-circle" size={18} color={colors.primary} />}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <View className="flex-1 items-center justify-center px-6">

        {/* Top accent bar */}
        <View
          className="absolute top-0 left-0 right-0 h-1.5 rounded-b-md"
          style={{ backgroundColor: colors.primary }}
        />

        {/* Logo card */}
        <View
          className="w-36 h-36 rounded-3xl items-center justify-center mb-8"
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
          <Image
            source={require('../../../assets/images/asaan_dealing.png')}
            className="w-24 h-24"
            resizeMode="contain"
          />
        </View>

        {/* "Welcome to" / "خوش آمدید" */}
        <Text
          className="text-sm mb-1"
          style={{
            fontFamily: scriptFont,
            color: colors.textSecondary,
            // Nastaliq welcome line needs tall lineHeight too
            lineHeight: isRTL ? 52 : 18,
            textAlign: isRTL ? 'right' : 'center',
          }}
        >
          {t('home.welcomeTo')}
        </Text>

        {/* App name */}
        <Text
          className="text-4xl text-center mb-2"
          style={{
            fontFamily: isRTL ? scriptFont : fonts.bold,
            color: colors.textPrimary,
            lineHeight: isRTL ? 64 : 42,
          }}
        >
          {t('home.title')}
        </Text>

        {/*
         * Urdu tagline — always Nastaliq + RTL writing direction.
         *
         * WHY lineHeight: 72?
         * NotoNastaliqUrdu has extreme descenders (parts below baseline).
         * On physical Android devices, React Native clips Text at its
         * measured height boundary. fontSize 19 needs ~72px lineHeight
         * to prevent the bottom of "فارم" being cut off.
         * paddingVertical adds a visible clip buffer on both sides.
         */}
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

        {/* Subtitle */}
        <Text
          className="text-sm text-center"
          style={{
            fontFamily: scriptFont,
            color: colors.textMuted,
            lineHeight: isRTL ? 36 : 18,
          }}
        >
          {t('home.subtitle')}
        </Text>

        {/* Divider */}
        <View className="flex-row items-center gap-3 my-7">
          <View style={{ height: 1, backgroundColor: colors.border, flex: 1, maxWidth: 60 }} />
          <View className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.primary }} />
          <View style={{ height: 1, backgroundColor: colors.border, flex: 1, maxWidth: 60 }} />
        </View>

        {/* "Under development" badge */}
        <View
          className="flex-row items-center gap-2 px-4 py-2 rounded-full"
          style={{
            backgroundColor: colors.primaryBgSubtle,
            borderWidth: 1,
            borderColor: colors.primaryBorder,
          }}
        >
          <View className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }} />
          <Text
            style={{
              fontFamily: scriptFont,
              color: colors.primaryText,
              fontSize: isRTL ? 13 : 11,
              lineHeight: isRTL ? 30 : 16,
              textTransform: isRTL ? undefined : 'uppercase',
              letterSpacing: isRTL ? 0 : 1,
            }}
          >
            {t('home.underDev')}
          </Text>
        </View>

        {/* Version */}
        <Text
          className="text-xs absolute bottom-10"
          style={{ fontFamily: fonts.regular, color: colors.textMuted }}
        >
          v1.0.0
        </Text>
      </View>
    </SafeAreaView>
  );
}
