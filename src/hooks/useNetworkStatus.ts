import { errorToast, infoToast } from '@/config/toast';
import { t } from '@/localization';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { useEffect, useRef } from 'react';

// ─── useNetworkStatus ─────────────────────────────────────────────────────────
/**
 * Monitors network connectivity and shows a toast when the device goes
 * offline or comes back online.
 *
 * Mount once at the root layout — no return value needed.
 */
export function useNetworkStatus(): void {
  // Skip first event (initial state at mount — not a change)
  const isFirstRun = useRef(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      if (isFirstRun.current) {
        isFirstRun.current = false;
        return;
      }

      if (!state.isConnected) {
        errorToast(t('network.offline'), 'top', 5000);
      } else {
        infoToast(t('network.backOnline'), 'top', 2500);
      }
    });

    return () => unsubscribe();
  }, []);
}
