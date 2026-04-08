---
description: Styling, theme tokens, typography, RTL, and accessibility rules for Asaan Dealing mobile
---

# Styling, Theme, i18n, and Accessibility

## 1. Styling decision matrix

- Prefer `styled-components/native` for reusable UI and most screen styling.
- Keep styled definitions in colocated `*.styles.ts` files.
- Use `StyleSheet.create` when styles are highly dynamic per render, animation-heavy, or the file already follows `createStyles(colors)`.
- Inline style usage is allowed only for very small one-off dynamic values.
- Do not use inline styles for full layout blocks or complex trees.

## 2. Theme and token usage

- Always consume theme via `useTheme()`.
- Prefer tokens from `src/theme/theme.ts` before hardcoded values.
- Use semantic colors (`colors.textPrimary`, `colors.primary`, `colors.border`, etc.).
- Avoid hardcoded hex colors when theme equivalents exist.
- If a value is reused in 3 or more places and token is missing, add a token in `src/theme/`.

## 3. Typography and language

- Use typography presets from `src/theme/typography.ts` where possible.
- Respect Urdu and RTL support.
- Use `scriptFont` from `useTheme()` for language-sensitive text.
- Apply `writingDirection` where needed for Urdu contexts.
- Do not hardcode user-facing strings in UI.
- In components use `useTranslation()`.
- In non-component files use localization helper `t(...)`.

## 4. Accessibility baseline

- Every interactive element must be accessible.
- Provide meaningful labels for icon-only actions.
- Add accessibility roles and hints where relevant.
- Keep touch targets around 44x44 minimum where practical.
- Do not rely on color alone to convey state.
- Maintain readable contrast in light and dark themes.
