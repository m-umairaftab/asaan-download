import { ThemeMode } from '../theme';

export const THEME_OPTIONS: { mode: ThemeMode; label: string; icon: string }[] = [
  { mode: ThemeMode.Light, label: 'Light', icon: 'sunny' },
  { mode: ThemeMode.Dark, label: 'Dark', icon: 'moon' },
  { mode: ThemeMode.System, label: 'Auto', icon: 'phone-portrait-outline' },
];
