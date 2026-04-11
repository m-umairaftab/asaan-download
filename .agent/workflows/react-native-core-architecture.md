---
description: Core Expo React Native architecture and folder ownership rules for Asaan Download
---

# React Native Core Architecture

## 1. Core stack rules

- Use Expo + React Native + Expo Router patterns only.
- Do not apply web-only or Next.js-specific patterns.
- Use TypeScript everywhere.
- Use `pnpm` only for scripts and dependency management.
- Reuse existing project utilities before adding a new library.

## 2. Project structure ownership

- Routes and navigators: `app/`
- Screens (feature level): `src/screens/`
- Reusable UI components: `src/components/ui/`
- Primitive building blocks: `src/components/elements/`
- Theme and tokens: `src/theme/`
- API clients/config: `src/config/`
- Hooks: `src/hooks/`
- Global state: `src/store/`
- Shared constants: `src/constants/`
- Shared utilities: `src/utils/`

## 3. Placement conventions

- Screen-specific components stay within that screen folder.
- Reusable components go to `src/components/ui/`.
- Logic reused by 2 or more features should become a hook in `src/hooks/`.
- Shared types/enums belong in `src/utils/types` and `src/utils/enums`.

## 4. Imports and naming basics

- Use `@/` for non-colocated imports.
- Use relative imports only in the same folder.
- Keep barrel files (`index.ts`) updated.
- Use clear descriptive names.
- Boolean names must follow `is`, `has`, `can`, `should` patterns.

## 5. Component implementation rules

- Keep screens focused on composition and behavior.
- Move heavy styles out of JSX.
- Avoid large inline style objects.
- Keep components single responsibility.
- Use early returns to avoid deep nesting.
- Remove dead code, unused imports, and commented-out blocks.
