import { t } from '@/localization';
import { AxiosError } from 'axios';
import Toast from 'react-native-toast-message';

// ─── Types ────────────────────────────────────────────────────────────────────

type ToastPosition = 'top' | 'bottom';

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Displays a success toast notification.
 *
 * @param message       - The message to display.
 * @param position      - Optional position ('top' | 'bottom'). Defaults to 'top'.
 * @param duration      - Visibility duration in ms. Defaults to 3000.
 */
export const successToast = (
  message: string,
  position: ToastPosition = 'top',
  duration = 3000
): void => {
  Toast.hide();

  Toast.show({
    type: 'success',
    text1: t('toast.successTitle'),
    text2: message,
    position,
    visibilityTime: duration,
  });
};

/**
 * Displays an error toast notification.
 *
 * @param message       - The message to display.
 * @param position      - Optional position ('top' | 'bottom'). Defaults to 'top'.
 * @param duration      - Visibility duration in ms. Defaults to 4000.
 */
export const errorToast = (
  message: string,
  position: ToastPosition = 'top',
  duration = 4000
): void => {
  Toast.hide();

  Toast.show({
    type: 'error',
    text1: t('toast.errorTitle'),
    text2: message,
    position,
    visibilityTime: duration,
  });
};

/**
 * Displays an informational toast notification.
 *
 * @param message       - The message to display.
 * @param position      - Optional position ('top' | 'bottom'). Defaults to 'top'.
 * @param duration      - Visibility duration in ms. Defaults to 3000.
 */
export const infoToast = (
  message: string,
  position: ToastPosition = 'top',
  duration = 3000
): void => {
  Toast.hide();

  Toast.show({
    type: 'info',
    text1: t('toast.infoTitle'),
    text2: message,
    position,
    visibilityTime: duration,
  });
};

// ─── Axios Error Extractor ────────────────────────────────────────────────────

/**
 * Extracts a human-readable message from an Axios or generic error.
 */
export const errorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    const err = error.response?.data?.message;
    if (typeof err === 'string') return err;
    if (Array.isArray(err)) return err[0];
  }
  return error instanceof Error ? error.message : t('common.error');
};

// ─── Axios Toast Wrapper ──────────────────────────────────────────────────────

/**
 * Shows an error toast for any caught error (Axios or generic).
 * Use this directly in catch blocks or as a React Query / mutation onError handler.
 */
export const onError = (error: unknown): void => {
  errorToast(errorMessage(error));
};
