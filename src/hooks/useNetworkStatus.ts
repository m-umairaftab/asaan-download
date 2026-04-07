import { useEffect, useRef } from 'react'
import NetInfo, { NetInfoState } from '@react-native-community/netinfo'
import { infoToast, errorToast } from '@/config/toast'

// ─── useNetworkStatus ─────────────────────────────────────────────────────────
/**
 * Monitors network connectivity and shows a toast when the device goes
 * offline or comes back online.
 *
 * Mount once at the root layout — no return value needed.
 */
export function useNetworkStatus(): void {
  // Skip first event (initial state at mount — not a change)
  const isFirstRun = useRef(true)

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      if (isFirstRun.current) {
        isFirstRun.current = false
        return
      }

      if (!state.isConnected) {
        errorToast('No internet connection', 'top', 5000)
      } else {
        infoToast('Back online', 'top', 2500)
      }
    })

    return () => unsubscribe()
  }, [])
}
