/**
 * Tab Layout — Asaan Download
 *
 * 4 tabs: Home · Download · My Downloads · Settings
 * Each tab styled with the app's blue theme tokens.
 * Active tab indicator uses a subtle glow effect via shadow.
 */

import { fonts, useTheme } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform, View } from 'react-native';

// ─── Active indicator dot under the active tab icon ───────────────────────────
function ActiveDot({ color }: { color: string }) {
  return (
    <View
      style={{
        width: 4,
        height: 4,
        borderRadius: 999,
        backgroundColor: color,
        marginTop: 3,
      }}
    />
  );
}

export default function TabLayout() {
  const { colors, isDark } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.tabBarBorder,
          borderTopWidth: 1,
          paddingTop: 6,
          paddingBottom: Platform.OS === 'ios' ? 0 : 8,
          height: Platform.OS === 'ios' ? 80 : 64,
          // Subtle elevation / shadow on the tab bar
          shadowColor: isDark ? colors.primary : '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: isDark ? 0.12 : 0.06,
          shadowRadius: 8,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontFamily: fonts.semibold,
          fontSize: 10,
          marginTop: 2,
          letterSpacing: 0.2,
        },
      }}
    >
      {/* ── Download ──────────────────────────────────────────────────────── */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Download',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'cloud-download' : 'cloud-download-outline'}
              color={color}
              size={22}
            />
          ),
        }}
      />

      {/* ── My Downloads ──────────────────────────────────────────────────── */}
      <Tabs.Screen
        name="downloads"
        options={{
          title: 'My Files',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'folder-open' : 'folder-open-outline'}
              color={color}
              size={22}
            />
          ),
        }}
      />

      {/* ── Settings ──────────────────────────────────────────────────────── */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'settings' : 'settings-outline'}
              color={color}
              size={22}
            />
          ),
        }}
      />
    </Tabs>
  );
}

