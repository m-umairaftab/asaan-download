---
description: Styling, theme tokens, typography, RTL, and accessibility rules for Asaan Download mobile
---

# Styling, Theme, i18n, and Accessibility

## 1. Component Styling Convention (`*.styles.ts`)

When implementing or refactoring UI, **avoid large inline `style={{ ... }}` blocks in JSX**.

- **Prefer**: Extract styles into colocated `*.styles.ts` files using `styled-components/native`.
- **Compose**: Keep the main component file focused on structure/logic and use styled wrappers from `./Component.styles.ts`.
- **Allow**: Small one-off inline styles for truly local dynamic tweaks (e.g., `style={{ marginTop: dynamicSpacing }}`), but not for full layouts/cards.
- **Use `StyleSheet.create`** ONLY when styles are highly dynamic per render, involve Reanimated, or if the file already follows a `createStyles(theme)` pattern.

### Folder Pattern

- `SomeComponent.tsx`
- `SomeComponent.styles.ts`

```tsx
// ✅ GOOD: SomeComponent.tsx
import { Card, Header, Title } from './SomeComponent.styles';
import { useTranslation } from 'react-i18next';

export function SomeComponent() {
  const { t } = useTranslation();
  return (
    <Card>
      <Header>
        <Title>{t('profile.title')}</Title>
      </Header>
    </Card>
  );
}
```

```ts
// ✅ GOOD: SomeComponent.styles.ts
import styled from 'styled-components/native';

export const Card = styled.View`
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.large}px;
  padding: ${({ theme }) => theme.spacing.medium}px;
`;
```

```tsx
// ❌ AVOID (large inline style blocks)
<View style={{ borderWidth: 1, borderColor: '#eee', borderRadius: 16, padding: 16 }}>...</View>
```

## 2. Theme Token Rules

All styling MUST use theme tokens from `src/theme/theme.ts`. Never hardcode raw values when a token exists.

### Spacing & Layout

Use `theme.spacing.*` for padding, margins, and gaps.

```ts
// ✅ GOOD
padding: ${({ theme }) => theme.spacing.medium}px;
margin-top: ${({ theme }) => theme.spacing.large}px;

// ❌ AVOID
padding: 16px;
margin-top: 24px;
```

### Typography

Always use defined font families, sizes, and weights from `theme.fonts`, `theme.fontSize`, and `theme.fontWeight`.

```ts
// ✅ GOOD
font-size: ${({ theme }) => theme.fontSize.title}px;
font-family: ${({ theme }) => theme.fonts.bold};
font-weight: ${({ theme }) => theme.fontWeight.bold};

// ❌ AVOID
font-size: 18px;
font-weight: 'bold';
```

### Border Radius

```ts
// ✅ GOOD
border-radius: ${({ theme }) => theme.radius.medium}px;

// ❌ AVOID
border-radius: 8px;
border-radius: 9999px;
```

### Colors

**ALWAYS** use semantic/scale colors from `theme.colors`. Do not hardcode hex or rgb values.

```ts
// ✅ GOOD
color: ${({ theme }) => theme.colors.textPrimary};
background-color: ${({ theme }) => theme.colors.backgroundAlt};
border-color: ${({ theme }) => theme.colors.border};

// ❌ AVOID
color: '#333333';
background-color: '#F5F5F5';
color: 'red';
```

### What if a token does NOT exist?

1. Check if a close token fits (need `13px`? Use `theme.spacing.small` ~`12px`).
2. If absolutely no token fits and it's a one-off, a raw value is acceptable (`max-width: 520px`).
3. If reused in 3+ places, add the token to the global `src/theme/theme.ts`.

## 3. Typography, Language, and RTL

- Use typography presets from `src/theme/typography.ts` where possible.
- **Respect Urdu and RTL support**:
  - Use `scriptFont` from `useTheme()` for language-sensitive text.
  - Apply `writingDirection` natively if required for Urdu context forcing.
- **NEVER hardcode user-facing strings**:
  - Use `useTranslation()` in components.
  - Use `t(...)` localization helper in non-component files.
  - Short generic labels inline (`OK`, `Cancel`) are somewhat acceptable but prefer translations.

## 4. Accessibility and UX Baseline

- **Touch Targets**: Keep minimum touch targets around `44x44` where practical.
- **Contrast**: Maintain readable contrast in both light and dark themes. Don't rely solely on color to convey state (e.g. error states should have icons/text, not just red text).
- **Labels**: Provide `accessibilityLabel` and `accessibilityHint` for icon-only buttons or ambiguous pressables.
- **Font Scaling (OS-level UX)**: Design layouts that gracefully handle OS-level font scaling.
  - Avoid hardcoded fixed heights for text containers.
  - Use `numberOfLines` for dynamic text that could overflow out of the screen.

## 5. Animations

- Avoid animating layout properties directly via Standard `Animated` API.
- For complex or scroll-driven animations, **ALWAYS prefer `react-native-reanimated`** to keep animations running smoothly on the UI thread at 60/120fps.
