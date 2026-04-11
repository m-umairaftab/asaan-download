# Asaan Download Mobile - Copilot Instructions

These rules are always-on for this repository. Follow them for every change unless the user explicitly overrides a rule.

## 1. Core Stack Rules

- Use Expo + React Native + Expo Router patterns only (not Next.js/web-only patterns).
- Use TypeScript everywhere. Do not use `any`; use `unknown` with narrowing when needed.
- Use `pnpm` only for scripts and dependency management.
- Reuse existing project utilities before adding new libraries.

## 2. Project Structure and Ownership

- Routes and navigators: `app/`
- Screens (feature-level): `src/screens/`
- Reusable UI components: `src/components/ui/`
- Primitive building blocks: `src/components/elements/`
- Theme and design tokens: `src/theme/`
- API clients/config: `src/config/`
- Hooks: `src/hooks/`
- Global state: `src/store/`
- Shared constants: `src/constants/`
- Shared utilities: `src/utils/`

### Placement conventions

- Screen-specific component stays with the screen folder.
- Reusable component goes into `src/components/ui/`.
- Cross-feature logic used by 2+ places becomes a hook in `src/hooks/`.
- Shared types/enums go to `src/utils/types` and `src/utils/enums`.

## 3. Imports, Exports, and Naming

- Use `@/` alias for non-colocated imports.
- Use relative imports only for same-folder files (for example `./HomeScreen.styles`).
- Keep `index.ts` barrel files updated when adding/removing public modules.
- Use clear, descriptive names. Avoid cryptic abbreviations.
- Boolean names must read like booleans: `isLoading`, `hasError`, `canSubmit`, `shouldRetry`.

## 4. React Native Component Rules

- Keep screens focused on composition and behavior; move heavy UI styles out of JSX.
- Avoid long inline style objects in JSX.
- Keep components single-responsibility; split when a file becomes too dense.
- Use early returns to reduce deep nesting.
- Remove dead code, commented-out blocks, and unused imports immediately.

## 5. Styling Decision Matrix (Critical)

### Default choice

- Prefer `styled-components/native` for reusable UI and most screen styling.
- Place styled definitions in colocated `*.styles.ts` files.

### Use `StyleSheet.create` when

- Styles are highly dynamic per-render and benefit from memoized style factories.
- You are implementing animation-heavy screens where plain style objects are clearer.
- A file already uses `createStyles(colors)` pattern and extending it is simpler.

### Inline style usage

- Allowed only for small, truly one-off dynamic values.
- Not allowed for full layout blocks/cards/complex UI trees.

## 6. Theme and Token Rules (React Native)

- Always consume theme via `useTheme()`.
- Use specific theme scale tokens (`.sm`, `.md`, `.lg`) instead of hardcoded numbers:
  - spacing: `theme.spacing.sm`, `theme.spacing.md`, etc.
  - radius: `theme.radius.md`, `theme.radius.lg`, `theme.radius.pill`, etc.
  - font sizes: `theme.fontSize.md`, `theme.fontSize.lg`, etc.
  - font weights: `theme.fontWeight.bold`, `theme.fontWeight.semibold`, etc.
- Always use semantic colors from theme (`colors.textPrimary`, `colors.primary`, `colors.border`, etc.).
- Do not hardcode hex colors if equivalent theme color exists.
- If a token does not exist and value is reused in 3+ places, add a token in `src/theme/`.

## 6.5 Responsiveness & Layouts (Flexbox First)

- **Layouts MUST prioritize Flexbox:** Use `flex: 1`, `flex-direction`, `justify-content` for natural scaling.
- **Avoid Fixed Dimensions:** Avoid strict `width: 300px` or `height: 500px` unless strictly for avatars/icons. Use percentages or flex.
- **Dynamic Scaling:** If dynamic dimensions are strictly needed, calculate them using `useWindowDimensions()` rather than assuming fixed sizes.
- **Proportional Scaling Functions:** For components needing exact relative proportions across all iPhones/iPads, use scaling utilities (e.g. `horizontalScale`, `verticalScale`, `moderateScale`) instead of static pixels.

## 7. Typography and Language Rules

- Use typography presets from `src/theme/typography.ts` where possible.
- Respect Urdu/RTL support:
  - Use `scriptFont` from `useTheme()` when rendering language-sensitive headings/body.
  - Apply `writingDirection` for Urdu contexts when needed.
- Do not hardcode user-facing strings in UI. Use i18n keys.
- In components use `useTranslation()`. In non-component files use `t(...)` from localization helper.

## 8. Lists and Rendering Performance

- Prefer `FlashList` from `@shopify/flash-list` for production lists.
- Avoid introducing new `FlatList` unless list is tiny/static and virtualization gains are irrelevant.
- For `FlashList`, provide:
  - stable `keyExtractor`
  - `estimatedItemSize`
  - memoized `renderItem`
  - `ListEmptyComponent` where appropriate
- Do not define heavy anonymous render functions inline inside list JSX.

## 9. State Management Rules

### Server state

- Use React Query for API-backed data.
- Define query/mutation hooks in `src/services/`.
- Do not fetch data directly inside UI components with raw axios calls.

### Global client state

- Use Redux Toolkit only for truly app-wide client state (for example language/theme/auth UI-level state).
- Keep feature-local UI state in component (`useState`/`useReducer`).
- Do not duplicate server state in Redux without a clear offline-first reason.

### Persistence and sensitive data

- Persist only required Redux slices via existing persist config.
- Store tokens in SecureStore via `src/utils/storage.ts`; never in plain AsyncStorage.

## 10. API and Networking Rules

- Use configured axios instance from `src/config/axiosConfig.ts`.
- Keep interceptors centralized; do not duplicate auth-header logic in multiple services.
- Surface API errors through shared toast/error helpers (`src/config/toast.ts`).
- Never swallow errors silently.
- Ensure React Query handles offline states gracefully (e.g., using `onlineManager`). Show 'Offline' UI indicators (toasts/banners) rather than throwing generic API timeout errors when the device loses connection.

## 11. Forms and Validation

- Use `react-hook-form` for non-trivial forms.
- Use yup schemas and shared rules from `src/config/validation.ts`.
- Keep validation messages consistent and translatable.
- Disable submit actions while mutation is in-flight.

## 12. Expo-Specific Rules

- Use Expo-first modules where project already depends on them.
- For public runtime config, only use `EXPO_PUBLIC_*` environment variables.
- Never place secrets in `EXPO_PUBLIC_*` vars.
- Keep splash/notifications/deep-link setup aligned with current app architecture in `app/_layout.tsx` and `src/config/notifications.ts`.

## 13. Accessibility and UX Baselines

- Every interactive element must be accessible:
  - meaningful labels for icon-only actions
  - proper accessibility roles/hints where relevant
- Minimum practical touch target should be around 44x44.
- Do not rely on color alone to communicate state.
- Ensure contrast remains readable in both light and dark themes.
- Design layouts that gracefully handle OS-level font scaling. Use `numberOfLines` for dynamic text and avoid hardcoded heights for text containers.

## 14. Reliability and Performance Practices

- Memoize expensive derived values with `useMemo`.
- Use `useCallback` for handlers passed to memoized children or list items.
- Clean up subscriptions/listeners/timers in `useEffect` cleanup.
- Prefer `expo-image` for remote image-heavy surfaces; `Image` is acceptable for local bundled assets.
- Avoid unnecessary re-renders from unstable object/array props.
- For complex or scroll-driven animations, always prefer `react-native-reanimated` instead of `Animated` API to ensure 60/120fps UI thread performance.
- Delay heavy synchronous operations (large dispatches, heavy parsing) until navigation animations finish using `InteractionManager.runAfterInteractions()`.

## 15. Error Handling and Logging

- Wrap async actions in `try/catch` where user feedback is needed.
- Use shared `onError`, `errorToast`, `successToast` helpers for consistent UX.
- Use `logger` utility instead of ad-hoc console statements.
- Never ignore rejected promises intentionally.
- Never log sensitive user data (PII, tokens, passwords) to 3rd party crash trackers (like Sentry/Crashlytics) or standard logs. Ensure sensitive data is redacted.
- Ensure `ErrorBoundary` is used to catch unexpected rendering exceptions to prevent complete app crashes and show a fallback UI.

## 16. Code Review Hygiene

- Do not leave TODOs without actionable context.
- If changing shared modules, check all consumers and assess regressions.
- Keep public APIs stable unless user requests a breaking change.
- Prefer small, focused diffs over broad unrelated refactors.

## 17. Validation Before Finishing

Run relevant checks after meaningful code changes:

- `pnpm type-check`
- `pnpm lint`
- `pnpm test`

If a shared component/hook/theme file changes:

- identify all usage sites
- verify no obvious breakage in those consumers
- report impacted files in your final summary

## 18. Commit Convention

- Follow conventional commits:
  - `feat:` new behavior
  - `fix:` bug fix
  - `refactor:` internal restructuring
  - `style:` non-functional styling update
  - `chore:` tooling/maintenance
  - `docs:` documentation
  - `test:` test-related changes

Keep commit subjects short, lowercase, and present tense.

## 19. TypeScript Rules (Strict)

- Never use `any` (explicit or implicit).
- For exported APIs (components, hooks, helpers), use explicit parameter and return types.
- Prefer `unknown` for unsafe input, then narrow with type guards.
- Prefer shared types/enums from `src/utils/types` and `src/utils/enums` when reuse is expected.
- Use `import type { ... }` for type-only imports.
- Avoid unsafe casting (`as X`) unless there is a strong, verified reason.
- Keep types close to usage:
  - feature-local types can stay colocated
  - cross-feature types move to shared type modules
- Prefer discriminated unions for variant state instead of multiple loose booleans.
- Variable/Function Naming: Use clear, descriptive names. NEVER use cryptic abbreviations (e.g., `cnt` -> `count`, `idx` -> `index`).
- Use boolean prefixes: `is`, `has`, `can`, `should`.
- Use handler prefixes: `handle` for internal functions, `on` for prop callbacks.
- Prefix custom types with `T` (e.g., `TUser`), interfaces with `I`.
- Control Flow: Avoid nested `if` statements. Use multiple early returns to keep the happy path un-nested.
## 20. PR Review Rules

- Review artifacts (`pr_XXXX_review.md` and summaries) MUST be written in **Roman Urdu** for quick reading.
- GitHub inline comments MUST be written in professional English.
- STRICT EXACT LINE MATCHING: Comments MUST be placed on the exact line the problematic code is defined, not referenced.
- Order findings by severity: critical -> high -> medium -> low.
- Focus on behavior, safety, performance, and maintainability; avoid style-only noise unless impactful.
- Check shared-file changes for consumer impact and mention affected usage sites.
- Keep review feedback actionable with a concrete fix direction.
- Do NOT use internal category tags (`[BUG]`, `[PERF]`) directly inside GitHub comments.
### Review checklist baseline

- Correctness and edge cases (null/undefined, async races, stale closures)
- Type safety and API contracts
- Performance (render churn, memoization, list virtualization)
- Security and secrets handling
- Accessibility and RTL/i18n behavior
- Error handling and user feedback consistency
