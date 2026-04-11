import { useEffect, useRef } from 'react';
// import * as Notifications from 'expo-notifications';
// import { registerForPushNotifications, type TPushToken } from '@/config/notifications';
// import { logger } from '@/utils/logger';

// ─── Types ────────────────────────────────────────────────────────────────────

type TUseNotificationsOptions = {
  /** Called once with the push token after permissions granted */
  onToken?: (token: any) => void;
  /** Called when a notification is received while app is open */
  onReceive?: (notification: any) => void;
  /** Called when user taps a notification */
  onResponse?: (response: any) => void;
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Sets up push notification registration and event listeners.
 * Mount once at the root — AppContent is the right place.
 *
 * Usage:
 *   useNotifications({
 *     onToken: (token) => dispatch(savePushToken(token.token)),
 *     onResponse: (res) => router.push(res.notification.request.content.data.screen),
 *   })
 */
export function useNotifications(options: TUseNotificationsOptions = {}): void {
  const { onToken, onReceive, onResponse } = options;

  // Stable refs so listeners don't re-attach on every render
  const onTokenRef = useRef(onToken);
  const onReceiveRef = useRef(onReceive);
  const onResponseRef = useRef(onResponse);

  // ── Sync latest callbacks into refs on every render ───────────────────────
  // Intentionally no dependency array: we always want the refs to hold the
  // most recent callbacks without causing the listener useEffect (below) to
  // re-run and re-attach/detach the notification subscriptions.
  // This is the standard "ref sync" pattern recommended by the React team.
  useEffect(() => {
    onTokenRef.current = onToken;
    onReceiveRef.current = onReceive;
    onResponseRef.current = onResponse;
  });

  useEffect(() => {
    // Notifications disabled for Expo Go compatibility
    /*
    // Register for push and fire onToken callback
    registerForPushNotifications().then(token => {
      if (token) onTokenRef.current?.(token);
    });

    // Foreground notification received
    const receiveSub = Notifications.addNotificationReceivedListener(notification => {
      logger.log('[Notifications] Received:', notification.request.content.title);
      onReceiveRef.current?.(notification);
    });

    // User tapped a notification
    const responseSub = Notifications.addNotificationResponseReceivedListener(response => {
      logger.log('[Notifications] Tapped:', response.notification.request.content.title);
      onResponseRef.current?.(response);
    });

    return () => {
      receiveSub.remove();
      responseSub.remove();
    };
    */
  }, []);
}
