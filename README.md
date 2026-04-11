# Asaan Download Mobile

React Native mobile app built with Expo Router, Redux Toolkit, React Query, and i18n.

## Requirements

- Node.js 20+
- pnpm 9+

## Setup

1. Install dependencies

   ```bash
   pnpm install
   ```

2. Configure environment variables (for local development use `.env.local`)

   ```env
   EXPO_PUBLIC_API_BASE_URL=http://localhost:3000/
   EXPO_PUBLIC_SOCKET_URL=http://localhost:3000/asaan_download
   ```

3. Start the app

   ```bash
   pnpm start
   ```

## Useful Scripts

- `pnpm start` - Start Expo dev server
- `pnpm android` - Run on Android
- `pnpm ios` - Run on iOS simulator
- `pnpm web` - Run web build
- `pnpm type-check` - Run TypeScript checks
- `pnpm lint` - Run ESLint
- `pnpm format` - Run Prettier format
- `pnpm reset-project` - Safe no-op helper (does not change project files)

## Build (EAS)

- `pnpm build:android:dev`
- `pnpm build:ios:dev`
- `pnpm build:android:preview`
- `pnpm build:ios:preview`
- `pnpm build:production`

## Environment Notes

- In production builds, `EXPO_PUBLIC_API_BASE_URL` and `EXPO_PUBLIC_SOCKET_URL` are required.
- In development, localhost defaults are used when env vars are missing.
