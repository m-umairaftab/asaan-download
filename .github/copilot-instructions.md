# Asaan Dealing Mobile - Copilot Instructions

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
- Use tokens from `src/theme/theme.ts` before hardcoded values:
  - spacing: `theme.spacing.*`
  - radius: `theme.radius.*`
  - font sizes/weights/families: `theme.fontSize.*`, `theme.fontWeight.*`, `theme.fonts.*`
  - shadows/durations: `theme.shadows.*`, `theme.duration.*`
- Always use semantic colors from theme (`colors.textPrimary`, `colors.primary`, `colors.border`, etc.).
- Do not hardcode hex colors if equivalent theme color exists.
- If a token does not exist and value is reused in 3+ places, add a token in `src/theme/`.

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

## 14. Reliability and Performance Practices

- Memoize expensive derived values with `useMemo`.
- Use `useCallback` for handlers passed to memoized children or list items.
- Clean up subscriptions/listeners/timers in `useEffect` cleanup.
- Prefer `expo-image` for remote image-heavy surfaces; `Image` is acceptable for local bundled assets.
- Avoid unnecessary re-renders from unstable object/array props.

## 15. Error Handling and Logging

- Wrap async actions in `try/catch` where user feedback is needed.
- Use shared `onError`, `errorToast`, `successToast` helpers for consistent UX.
- Use `logger` utility instead of ad-hoc console statements.
- Never ignore rejected promises intentionally.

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
- Keep object/function names descriptive; avoid cryptic abbreviations.
- If a generic is needed, use meaningful names (`TResponse`, `TParams`) and constraints.

## 20. PR Review Rules

- For review requests, prioritize findings first (bugs, regressions, risks), then summary.
- Order findings by severity: critical -> high -> medium -> low.
- Every finding must include exact file location and concise reasoning.
- Focus on behavior, safety, performance, and maintainability; avoid style-only noise unless impactful.
- Check shared-file changes for consumer impact and mention affected usage sites.
- Confirm test/type/lint coverage relevant to the changed scope.
- If no findings are discovered, explicitly state that and mention residual risks/testing gaps.
- Keep review feedback actionable with a concrete fix direction.

### Review checklist baseline

- Correctness and edge cases (null/undefined, async races, stale closures)
- Type safety and API contracts
- Performance (render churn, memoization, list virtualization)
- Security and secrets handling
- Accessibility and RTL/i18n behavior
- Error handling and user feedback consistency
