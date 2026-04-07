import { logger } from '@/utils/logger';
import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// ─── Foreground Behaviour ─────────────────────────────────────────────────────
// Show notification banner even when app is open (iOS default is silent)

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// ─── Types ────────────────────────────────────────────────────────────────────

export type TPushToken = {
  type: 'expo' | 'fcm' | 'apns';
  token: string;
};

const FALLBACK_PROJECT_ID = process.env.EXPO_PUBLIC_EAS_PROJECT_ID;

function resolveProjectId(): string | null {
  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId ??
    FALLBACK_PROJECT_ID;

  if (typeof projectId === 'string' && projectId.trim().length > 0) {
    return projectId;
  }

  return null;
}

// ─── Permission + Token ───────────────────────────────────────────────────────

/**
 * Requests notification permissions and returns the Expo push token.
 * Returns null if permissions are denied or token fetch fails.
 */
export async function registerForPushNotifications(): Promise<TPushToken | null> {
  if (Constants.appOwnership === 'expo') {
    logger.info(
      '[Notifications] Expo Go detected. Push notifications are limited here; use a development build for full support.'
    );
    return null;
  }

  // Android: create notification channel
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#0077CC',
    });
  }

  // Check existing permission
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  // Request if not already granted
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    logger.warn('[Notifications] Permission denied');
    return null;
  }

  const projectId = resolveProjectId();

  if (!projectId) {
    logger.warn(
      '[Notifications] Missing EAS projectId. Set expo.extra.eas.projectId in app config or EXPO_PUBLIC_EAS_PROJECT_ID.'
    );
    return null;
  }

  // Get Expo push token
  try {
    const tokenData = await Notifications.getExpoPushTokenAsync({ projectId });
    logger.log('[Notifications] Push token:', tokenData.data);
    return { type: 'expo', token: tokenData.data };
  } catch (error) {
    logger.error('[Notifications] Failed to get push token:', error);
    return null;
  }
}

// ─── Schedule Local Notification (utility) ────────────────────────────────────

/**
 * Schedule a local notification (useful for reminders, order updates, etc.)
 */
export async function scheduleLocalNotification(
  title: string,
  body: string,
  delaySeconds = 0
): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger:
      delaySeconds > 0
        ? { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: delaySeconds }
        : null,
  });
}
