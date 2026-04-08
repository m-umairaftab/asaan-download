import { ErrorBoundary } from '@/components/ui';
import { AnimatedSplash } from '@/components/ui/splash/AnimatedSplash';
import { queryClient } from '@/config/reactQuery';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { useNotifications } from '@/hooks/useNotifications';
import i18n from '@/localization';
import { persistor, selectLanguage, store, useAppSelector } from '@/store';
import { ThemeProvider, useTheme } from '@/theme';
import { configureAuthErrorHandler } from '@/utils/authErrorHandler';
import { storage } from '@/utils/storage';
import {
  Inter_100Thin,
  Inter_200ExtraLight,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  Inter_900Black,
  useFonts,
} from '@expo-google-fonts/inter';
import { NotoNastaliqUrdu_400Regular } from '@expo-google-fonts/noto-nastaliq-urdu';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

// Keep native splash visible while JS + fonts are still loading.
SplashScreen.preventAutoHideAsync();

// ─── I18n Sync ────────────────────────────────────────────────────────────────
// Syncs i18n translations with Redux language state (RTL handled in ThemeProvider).
function I18nSync() {
  const language = useAppSelector(selectLanguage);

  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);

  return null;
}

function AppShell({
  splashDone,
  onSplashFinished,
}: {
  splashDone: boolean;
  onSplashFinished: () => void;
}) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <>
      <StatusBar style="auto" />

      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
        {/* Main app navigation */}
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="+not-found" />
        </Stack>

        {/* ── Animated splash overlay ──────────────────────────────────────────
            Lives inside ThemeProvider → has access to correct dark/light colors.
            Calls SplashScreen.hideAsync() instantly on mount so native splash
            is replaced seamlessly by this themed overlay, then animates out. */}
        {!splashDone && <AnimatedSplash onFinished={onSplashFinished} />}

        {/* ── Toast notifications — must be last child so it renders on top ── */}
        {/* Toast renders in an overlay layer, so safe-area inset must be applied explicitly. */}
        <Toast
          topOffset={Math.max(insets.top, 0) + 12}
          bottomOffset={Math.max(insets.bottom, 12)}
        />
      </SafeAreaView>
    </>
  );
}

// ─── App Content ──────────────────────────────────────────────────────────────
function AppContent() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_100Thin,
    Inter_200ExtraLight,
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    Inter_900Black,
    NotoNastaliqUrdu_400Regular,
  });

  // Controls whether the animated splash overlay is still visible.
  // AnimatedSplash itself calls SplashScreen.hideAsync() immediately on mount,
  // then runs its entrance animation, then calls onFinished → splashDone = true.
  const [splashDone, setSplashDone] = useState(false);

  // Monitor network connectivity (shows toast on offline/online)
  useNetworkStatus();

  // Register for push notifications
  useNotifications({
    onToken: token => {
      // TODO: send token.token to your backend when auth is ready
      // e.g. dispatch(savePushToken(token.token))
    },
    onResponse: _response => {
      // TODO: handle notification tap (deep link / navigate)
      // e.g. router.push(response.notification.request.content.data.screen)
    },
  });

  // Load token from SecureStore into memory cache on startup
  useEffect(() => {
    storage.loadToken();
  }, []);

  // Register app-level unauthorized handling for shared side effects.
  useEffect(() => {
    configureAuthErrorHandler({
      onUnauthorized: () => {
        queryClient.clear();
      },
    });

    return () => {
      configureAuthErrorHandler({});
    };
  }, []);

  // While fonts are still loading, return null — native splash keeps showing.
  if (!fontsLoaded && !fontError) return null;

  return (
    <ThemeProvider>
      <I18nSync />
      <AppShell splashDone={splashDone} onSplashFinished={() => setSplashDone(true)} />
    </ThemeProvider>
  );
}

// ─── Root Layout ──────────────────────────────────────────────────────────────
export default function RootLayout() {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            {/* PersistGate waits for AsyncStorage to rehydrate Redux state before rendering */}
            <PersistGate loading={null} persistor={persistor}>
              <AppContent />
            </PersistGate>
          </QueryClientProvider>
        </Provider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}
