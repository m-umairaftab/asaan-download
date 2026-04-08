import { errorToast, infoToast } from '@/config/toast';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

// ─── useNetworkStatus ─────────────────────────────────────────────────────────
/**
 * Monitors network connectivity and shows a toast when the device goes
 * offline or comes back online.
 *
 * Mount once at the root layout — no return value needed.
 */
export function useNetworkStatus(): void {
  const { t } = useTranslation();

  // Track previous computed internet state to avoid duplicate toasts.
  const lastOnlineState = useRef<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      // isInternetReachable may be null briefly, treat only explicit false as offline.
      const isOnline = Boolean(state.isConnected) && state.isInternetReachable !== false;

      if (lastOnlineState.current === null) {
        lastOnlineState.current = isOnline;
        return;
      }

      if (lastOnlineState.current === isOnline) return;

      lastOnlineState.current = isOnline;

      if (!isOnline) {
        errorToast(t('network.offline'), 'top', 5000);
      } else {
        infoToast(t('network.backOnline'), 'top', 2500);
      }
    });

    return () => unsubscribe();
  }, [t]);
}
