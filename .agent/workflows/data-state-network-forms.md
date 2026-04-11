---
description: Lists, state, API, forms, Expo config, and error handling rules for Asaan Download mobile
---

# Data, State, Network, and Forms

## 1. Lists and rendering performance

- Prefer `FlashList` from `@shopify/flash-list` for production lists.
- Avoid introducing new `FlatList` unless list is tiny/static.
- For `FlashList`, provide stable `keyExtractor`, `estimatedItemSize`, memoized `renderItem`, and `ListEmptyComponent` where appropriate.
- Avoid heavy anonymous render functions inline in list JSX.

## 2. State management

### Server state

- Use React Query for API-backed data.
- Define query and mutation hooks in `src/services/`.
- Do not fetch directly in UI components with raw axios calls.

### Global client state

- Use Redux Toolkit only for truly app-wide client state.
- Keep feature-local UI state in component scope (`useState`/`useReducer`).
- Do not duplicate server state in Redux without clear offline-first need.

### Persistence and sensitive data

- Persist only required Redux slices.
- Store tokens in SecureStore via `src/utils/storage.ts`.
- Never store tokens in plain AsyncStorage.

## 3. API and networking

- Use configured axios instance from `src/config/axiosConfig.ts`.
- Keep interceptors centralized.
- Do not duplicate auth-header logic in services.
- Surface API errors through shared helpers in `src/config/toast.ts`.
- Never swallow errors silently.
- Handle offline states gracefully with React Query (e.g., using `onlineManager`). Avoid generic API timeouts; show 'Offline' toasts/banners when connection is lost.

## 4. Forms and validation

- Use `react-hook-form` for non-trivial forms.
- Use yup schemas and shared rules from `src/config/validation.ts`.
- Keep validation messages consistent and translatable.
- Disable submit while mutation is in flight.

## 5. Expo-specific rules

- Prefer Expo-first modules when already available in the project.
- Use only `EXPO_PUBLIC_*` for public runtime config values.
- Never put secrets in `EXPO_PUBLIC_*` variables.
- Keep splash, notifications, and deep-link setup aligned with `app/_layout.tsx` and `src/config/notifications.ts`.

## 6. Reliability and error handling

- Memoize expensive derived values with `useMemo`.
- Use `useCallback` for handlers passed to memoized children/list items.
- Clean up listeners, subscriptions, and timers in `useEffect` cleanup.
- Prefer `expo-image` for remote image-heavy surfaces.
- Wrap user-facing async actions with `try/catch`.
- Use shared `onError`, `errorToast`, `successToast` helpers.
- Use `logger` instead of ad-hoc console logs.
- Do not ignore rejected promises.
- Delay heavy synchronous operations until screen transitions finish using `InteractionManager.runAfterInteractions()`.
- Never log sensitive user data (PII, tokens, passwords) to 3rd party crash trackers (like Sentry/Crashlytics). Ensure logs are redacted.
- Ensure `ErrorBoundary` is used to catch tree-level rendering exceptions and show fallback UI instead of crashing the app.
