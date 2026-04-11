import { SettingItem, Toggle } from '@/components/ui';
import { THEME_OPTIONS } from '@/constants';
// Language hook removed
import { fonts, useTheme } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Platform, ScrollView, StatusBar, Text, View } from 'react-native';
import {
  AppInfoCard,
  AppLogoWrap,
  AppName,
  AppTagline,
  Header,
  HeaderSubtitle,
  HeaderTitle,
  ScreenRoot,
  Section,
  SectionCard,
  SectionLabel,
  SettingRowDivider,
  ThemeOption,
  ThemeOptionLabel,
  ThemePickerRow,
  VersionBadge,
  VersionText,
} from './SettingsScreen.styles';

export function SettingsScreen() {
  const { colors, isDark, themePreference, setTheme } = useTheme();

  // Local toggles (UI only — will persist via redux/storage later)
  const [notifications, setNotifications] = useState(true);
  const [autoDownload, setAutoDownload] = useState(false);
  const [wifiOnly, setWifiOnly] = useState(true);

  return (
    <ScreenRoot style={{ backgroundColor: colors.background }}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
        translucent={Platform.OS === 'android'}
      />

      <View style={{ height: 4, backgroundColor: colors.primary, opacity: 0.9 }} />

      <Header>
        <HeaderTitle style={{ fontFamily: fonts.bold, color: colors.textPrimary }}>
          Settings
        </HeaderTitle>
        <HeaderSubtitle style={{ color: colors.textMuted }}>
          Customize your experience
        </HeaderSubtitle>
      </Header>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ── Appearance ──────────────────────────────────────────────────────── */}
        <Section>
          <SectionLabel style={{ color: colors.textMuted }}>Appearance</SectionLabel>
          <SectionCard style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
            <View style={{ padding: 12, paddingBottom: 8 }}>
              <Text
                style={{
                  fontFamily: fonts.medium,
                  fontSize: 14,
                  color: colors.textPrimary,
                  marginBottom: 10,
                  paddingHorizontal: 4,
                }}
              >
                Theme
              </Text>
              <ThemePickerRow style={{ backgroundColor: colors.backgroundSubtle }}>
                {THEME_OPTIONS.map(opt => {
                  const isActive = themePreference === opt.mode;
                  return (
                    <ThemeOption
                      key={opt.mode}
                      onPress={() => setTheme(opt.mode)}
                      style={{
                        backgroundColor: isActive ? colors.primary : 'transparent',
                        shadowColor: isActive ? colors.primary : 'transparent',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: isActive ? 0.35 : 0,
                        shadowRadius: 6,
                        elevation: isActive ? 4 : 0,
                      }}
                    >
                      <Ionicons
                        name={opt.icon as any}
                        size={14}
                        color={isActive ? '#fff' : colors.textMuted}
                      />
                      <ThemeOptionLabel style={{ color: isActive ? '#fff' : colors.textMuted }}>
                        {opt.label}
                      </ThemeOptionLabel>
                    </ThemeOption>
                  );
                })}
              </ThemePickerRow>
            </View>
          </SectionCard>
        </Section>

        {/* ── Downloads ─────────────────────────────────────────────────────── */}
        <Section>
          <SectionLabel style={{ color: colors.textMuted }}>Downloads</SectionLabel>
          <SectionCard style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
            <SettingItem
              icon="folder-open-outline"
              iconColor={colors.warning}
              iconBg={colors.warningBg}
              title="Download Path"
              subtitle="Where files are saved"
              value="Default"
              dividerColor={colors.border}
            />
            <SettingItem
              icon="options-outline"
              iconColor={colors.primary}
              iconBg={colors.primaryBg}
              title="Default Quality"
              subtitle="Preferred video quality"
              value="720p"
              dividerColor={colors.border}
            />
            <SettingItem
              icon="musical-note-outline"
              iconColor={colors.success}
              iconBg={colors.successBg}
              title="Audio Format"
              subtitle="Default audio container"
              value="MP3"
              dividerColor={colors.border}
            />
            <SettingItem
              icon="wifi-outline"
              iconColor={colors.info}
              iconBg={colors.infoBg}
              title="Wi-Fi Only"
              subtitle="Download only on Wi-Fi"
              showArrow={false}
              divider={true}
              dividerColor={colors.border}
              rightElement={<Toggle value={wifiOnly} onToggle={() => setWifiOnly(v => !v)} />}
            />
            <SettingItem
              icon="push-outline"
              iconColor={colors.primary}
              iconBg={colors.primaryBgSubtle}
              title="Auto-Copy URL"
              subtitle="Paste clipboard URL on open"
              showArrow={false}
              divider={false}
              dividerColor={colors.border}
              rightElement={
                <Toggle value={autoDownload} onToggle={() => setAutoDownload(v => !v)} />
              }
            />
          </SectionCard>
        </Section>

        {/* ── Notifications ─────────────────────────────────────────────────── */}
        <Section>
          <SectionLabel style={{ color: colors.textMuted }}>Notifications</SectionLabel>
          <SectionCard style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
            <SettingItem
              icon="notifications-outline"
              iconColor={colors.primary}
              iconBg={colors.primaryBg}
              title="Download Alerts"
              subtitle="Notify when downloads complete"
              showArrow={false}
              divider={false}
              rightElement={
                <Toggle value={notifications} onToggle={() => setNotifications(v => !v)} />
              }
            />
          </SectionCard>
        </Section>

        {/* ── About ─────────────────────────────────────────────────────────── */}
        <Section>
          <SectionLabel style={{ color: colors.textMuted }}>About</SectionLabel>
          <SectionCard style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
            <SettingItem
              icon="globe-outline"
              iconColor={colors.primary}
              iconBg={colors.primaryBg}
              title="Supported Sites"
              subtitle="YouTube, Vimeo, Twitter + 1000 more"
              dividerColor={colors.border}
            />
            <SettingItem
              icon="code-slash-outline"
              iconColor={colors.textMuted}
              iconBg={colors.backgroundSubtle}
              title="Powered by yt-dlp"
              subtitle="Open-source media downloader"
              showArrow={false}
              divider={false}
              dividerColor={colors.border}
            />
          </SectionCard>
        </Section>

        {/* ── App Info Card ──────────────────────────────────────────────────── */}
        <AppInfoCard style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
          <AppLogoWrap
            style={{ backgroundColor: colors.primaryBgSubtle, borderColor: colors.primaryBorder }}
          >
            <Ionicons name="cloud-download" size={30} color={colors.primary} />
          </AppLogoWrap>
          <AppName style={{ color: colors.textPrimary }}>Asaan Download</AppName>
          <AppTagline style={{ color: colors.textMuted }}>
            Download videos, audio & playlists{'\n'}from 1000+ websites with ease.
          </AppTagline>
          <VersionBadge
            style={{ backgroundColor: colors.primaryBgSubtle, borderColor: colors.primaryBorder }}
          >
            <VersionText style={{ color: colors.primaryText }}>Version 1.0.0 — Beta</VersionText>
          </VersionBadge>
          <Text
            style={{
              fontFamily: fonts.regular,
              fontSize: 11,
              color: colors.textMuted,
              marginTop: 4,
            }}
          >
            © {new Date().getFullYear()} TacticMinds. All rights reserved.
          </Text>
        </AppInfoCard>

        <View style={{ height: 24 }} />
      </ScrollView>
    </ScreenRoot>
  );
}
