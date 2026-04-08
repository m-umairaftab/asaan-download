---
description: TypeScript rules for Asaan Dealing mobile (strict typing, naming, imports)
---

# TypeScript Best Practices

These rules apply to all `.ts` and `.tsx` files.

## 1. Strict typing required

- Never use `any` (explicit or implicit).
- Use `unknown` for unsafe input, then narrow with type guards.
- For exported APIs (components, hooks, helpers), always provide explicit parameter and return types.
- Prefer discriminated unions for variant state instead of multiple loose booleans.
- Avoid unsafe casting (`as X`) unless the reason is verified.
- Use meaningful generic names like `TResponse`, `TParams`, `TItem`.

## 2. Shared types and enums

- Reuse shared types/enums from `src/utils/types` and `src/utils/enums` when reuse is expected.
- Keep feature-local types close to usage.
- Move cross-feature types to shared type modules.

## 3. Imports and module boundaries

- Use `@/` alias for non-colocated imports.
- Use relative imports only for same-folder files (for example `./HomeScreen.styles`).
- Use `import type { ... }` for type-only imports.
- Keep `index.ts` barrel files updated when public modules change.

## 4. Naming rules

- Use clear, descriptive names and avoid cryptic abbreviations.
- Boolean names must read like booleans (`isLoading`, `hasError`, `canSubmit`, `shouldRetry`).
- Keep function and object names intent-driven and domain-specific.

## 5. Quick self-check before finishing

- No `any` introduced.
- Exported APIs are explicitly typed.
- Type imports use `import type` where applicable.
- Shared types are reused where it improves consistency.
- Naming stays readable and descriptive.
