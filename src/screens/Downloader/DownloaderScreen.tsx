import { FORMAT_OPTIONS, MODE_CONFIG, QUALITY_OPTIONS } from '@/constants';
import { useTheme } from '@/theme';
import { DownloadMode } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Keyboard, Platform, StatusBar, Text, TouchableWithoutFeedback, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { downloadService } from '@/services/download.service';
import { downloadAndSaveFile } from '@/utils';

import {
  Header,
  HeaderRow,
  HeaderSubtitle,
  HeaderTitle,
  ProgressFill,
  ProgressTrack,
  ScreenRoot,
  ScrollContainer,
  ScrollContent,
  StatusCard,
  StatusLabel,
  StatusRow,
  StatusValue,
  TipContent,
  TipIconWrap,
  TipText,
  TipTitle,
  TipsCard,
} from './DownloaderScreen.styles';

import { DownloadCTA } from './components/DownloadCTA';
import { ModeTabs } from './components/ModeTabs';
import { OptionsPicker } from './components/OptionsPicker';
import { URLInputCard } from './components/URLInputCard';

export function DownloaderScreen() {
  const { colors, isDark } = useTheme();

  // State
  const [url, setUrl] = useState('');
  const [mode, setMode] = useState<DownloadMode>('video');
  const [selectedQuality, setSelectedQuality] = useState('720');
  const [selectedFormat, setSelectedFormat] = useState('mp4');

  // Simulated download state (placeholder — no real API yet)
  const [downloading, setDownloading] = useState(false);
  const [progress] = useState(0);

  const handleModeChange = (next: DownloadMode) => {
    setMode(next);
    setSelectedQuality(QUALITY_OPTIONS[next][1]?.value ?? QUALITY_OPTIONS[next][0].value);
    setSelectedFormat(FORMAT_OPTIONS[next][0].value);
  };

  const handleDownload = async () => {
    if (!url.trim()) return;
    Keyboard.dismiss();

    try {
      setDownloading(true);

      // 1. Ask backend to fetch from YouTube
      const result = await downloadService.startDownload({
        url,
        mode,
        quality: selectedQuality,
        format: selectedFormat,
      });

      if (result?.files && result.files.length > 0) {
        // 2. We have a download URL from the backend
        const fileData = result.files[0];

        // 3. Download to phone storage
        const saved = await downloadAndSaveFile(fileData.downloadUrl, fileData.fileName);

        if (saved) {
          Toast.show({
            type: 'success',
            text1: 'Download Complete',
            text2: 'The file has been saved to your device.',
          });
          setUrl(''); // clear input on success
        } else {
          Toast.show({
            type: 'error',
            text1: 'Save Failed',
            text2: 'Could not save the file to your device.',
          });
        }
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Download Failed',
        text2: error.message || 'An unexpected error occurred.',
      });
    } finally {
      setDownloading(false);
    }
  };

  const isUrlValid = url.trim().startsWith('http');

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScreenRoot style={{ backgroundColor: colors.background }}>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={colors.background}
          translucent={Platform.OS === 'android'}
        />

        {/* ── Accent gradient bar ─────────────────────────────────────────── */}
        <View style={{ height: 4, backgroundColor: colors.primary, opacity: 0.9 }} />

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <Header>
          <HeaderRow>
            <View>
              <HeaderTitle style={{ color: colors.textPrimary }}>Asaan Download</HeaderTitle>
              <HeaderSubtitle style={{ color: colors.textMuted }}>
                Paste a URL and choose your format
              </HeaderSubtitle>
            </View>

            <View
              style={{
                backgroundColor: colors.primaryBgSubtle,
                borderWidth: 1,
                borderColor: colors.primaryBorder,
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 6,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Ionicons name="flash" size={13} color={colors.primary} />
              <Text style={{ fontSize: 11, color: colors.primaryText, letterSpacing: 0.4 }}>
                1000+ Sites
              </Text>
            </View>
          </HeaderRow>
        </Header>

        <ScrollContainer keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <ScrollContent>
            {/* ── URL Input ────────────────────────────────────────────────── */}
            <URLInputCard url={url} setUrl={setUrl} onSubmit={handleDownload} />

            {/* ── Mode Tabs (Segmented Control) ───────────────────────────── */}
            <ModeTabs mode={mode} onModeChange={handleModeChange} />

            {/* ── Quality Options ─────────────────────────────────────────── */}
            <OptionsPicker
              title={mode === 'playlist' ? 'Items Range' : 'Quality'}
              options={QUALITY_OPTIONS[mode]}
              selectedValue={selectedQuality}
              onSelect={setSelectedQuality}
            />

            {/* ── Format / Container Options ──────────────────────────────── */}
            <OptionsPicker
              title={mode === 'playlist' ? 'Download Mode' : 'Format / Container'}
              options={FORMAT_OPTIONS[mode]}
              selectedValue={selectedFormat}
              onSelect={setSelectedFormat}
            />

            {/* ── Simulated Progress (shown while downloading) ──────────── */}
            {downloading && (
              <StatusCard
                style={{
                  backgroundColor: colors.primaryBgSubtle,
                  borderColor: colors.primaryBorder,
                }}
              >
                <StatusRow>
                  <StatusLabel style={{ color: colors.textPrimary }}>
                    Preparing download…
                  </StatusLabel>
                  <StatusValue style={{ color: colors.primary }}>
                    {Math.round(progress * 100)}%
                  </StatusValue>
                </StatusRow>
                <ProgressTrack style={{ backgroundColor: colors.primaryBg }}>
                  <ProgressFill
                    style={{ width: `${progress * 100}%` as any, backgroundColor: colors.primary }}
                  />
                </ProgressTrack>
              </StatusCard>
            )}

            {/* ── Download Button ─────────────────────────────────────────── */}
            <DownloadCTA
              label={MODE_CONFIG[mode].label}
              isUrlValid={isUrlValid}
              downloading={downloading}
              onDownload={handleDownload}
            />

            {/* ── Info Tip ──────────────────────────────────────────────────── */}
            <TipsCard style={{ backgroundColor: colors.infoBg, borderColor: colors.infoBorder }}>
              <TipIconWrap style={{ backgroundColor: colors.primaryBgSubtle }}>
                <Ionicons name="information-circle" size={20} color={colors.primary} />
              </TipIconWrap>
              <TipContent>
                <TipTitle style={{ color: colors.textPrimary }}>
                  {MODE_CONFIG[mode].label} Download
                </TipTitle>
                <TipText style={{ color: colors.textSecondary }}>{MODE_CONFIG[mode].desc}</TipText>
              </TipContent>
            </TipsCard>
          </ScrollContent>
        </ScrollContainer>
      </ScreenRoot>
    </TouchableWithoutFeedback>
  );
}
