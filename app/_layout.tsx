import React, { useEffect } from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import * as SplashScreen from 'expo-splash-screen'
import {
  useFonts,
  Inter_100Thin,
  Inter_200ExtraLight,
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  Inter_900Black,
} from '@expo-google-fonts/inter'
import { NotoNastaliqUrdu_400Regular } from '@expo-google-fonts/noto-nastaliq-urdu'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import i18n from '@/localization'
import { store, persistor, useAppSelector, selectLanguage } from '@/store'
import { ThemeProvider } from '@/theme'
import '../global.css'

SplashScreen.preventAutoHideAsync()

// ─── I18n Sync ────────────────────────────────────────────────────────────────
// Listens to Redux language state (rehydrated by persist) and syncs i18n + RTL.

// Sync i18n translations with Redux language state (RTL handled inside ThemeProvider)
function I18nSync() {
  const language = useAppSelector(selectLanguage)

  useEffect(() => {
    i18n.changeLanguage(language)
  }, [language])

  return null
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
  })

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync()
    }
  }, [fontsLoaded, fontError])

  if (!fontsLoaded && !fontError) return null

  return (
    <ThemeProvider>
      <I18nSync />
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </ThemeProvider>
  )
}

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default function RootLayout() {
  return (
    <Provider store={store}>
      {/* PersistGate waits for AsyncStorage to rehydrate Redux state before rendering */}
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  )
}
