---
description: TypeScript rules for Asaan Download mobile (strict typing, naming, imports)
---

# TypeScript Best Practices

These rules apply to ALL `.ts` and `.tsx` files in the project.

## 1. Naming Conventions

### Always use descriptive, full names — no abbreviations

```ts
// ✅ GOOD — full, readable names
const cityName = 'Lahore'
const totalServiceCount = services.length
const isUserAuthenticated = true
const selectedCategory = getCategory()
const errorMessage = error.response?.data?.message

// ❌ AVOID — cryptic abbreviations
const c = 'Lahore'        // what is c?
const cnt = services.length
const auth = true
const sel = getCategory()
const msg = error.response?.data?.message
const idx = 0             // use index
const e = error           // use error
const res = await fetch() // use response
const cb = () => {}       // use callback or onComplete etc.
```

### Common abbreviations that ARE acceptable
These are industry-standard and widely understood:
- `id`, `url`, `api`, `http`, `dto`, `ref`, `src`, `img`
- Loop counters `i`, `j` are OK **only inside short array `.map()`/`.forEach()`**
- `e` only when it's the event in a VERY short inline handler: `onPress={e => e.stopPropagation()}`

### Casing rules

| What | Case | Example |
|---|---|---|
| Variables & functions | `camelCase` | `serviceCount`, `handleSubmit` |
| React components | `PascalCase` | `TaskCard`, `ServiceView` |
| Types & interfaces | `PascalCase` with `T` prefix | `TTaskCard`, `TServiceProps` |
| Enums | `PascalCase` | `CardMode`, `ServiceStatus` |
| Enum values | `SCREAMING_SNAKE_CASE` | `CardMode.GRID_VIEW` |
| Constants (file-level) | `SCREAMING_SNAKE_CASE` | `PAGE_SIZE`, `SCROLL_THRESHOLD` |
| Files (components) | `PascalCase` | `TaskCard.tsx`, `ServiceView.tsx` |
| Files (hooks/utils) | `camelCase` | `useInfiniteScroll.ts`, `formatDate.ts` |

### Boolean variables — use `is`, `has`, `can`, `should` prefix

```ts
// ✅ GOOD
const isLoading = true
const hasNextPage = false
const canDelete = user.role === 'admin'
const shouldShowFilter = services.length > 0

// ❌ AVOID
const loading = true
const nextPage = false
const deleteAllowed = user.role === 'admin'
```

### Event handlers — use `handle` prefix

```ts
// ✅ GOOD
const handleSubmit = () => { ... }
const handleFilterChange = (value: string) => { ... }
const handleDeletePress = (id: string) => { ... }

// ❌ AVOID
const submit = () => { ... }
const onFilter = () => { ... }  // reserve 'on' for props, not local handlers
const doDelete = (id: string) => { ... }
```

### Prop callbacks — use `on` prefix

```ts
// ✅ GOOD — props use 'on'
type TCardProps = {
  onDelete: (id: string) => void
  onEdit: () => void
}

// ❌ AVOID
type TCardProps = {
  deleteCallback: (id: string) => void
  handleEdit: () => void
}
```

### Arrays and collections — use plural nouns

```ts
// ✅ GOOD
const services: TService[] = []
const selectedCategories: string[] = []
const taskIds: string[] = []

// ❌ AVOID
const serviceList = []   // redundant 'List' suffix
const serviceArr = []    // 'arr' is an abbreviation
const data = []          // too vague — what data?
```

### Functions — use verb + noun

```ts
// ✅ GOOD
function getTaskerServices() { }
function formatCurrency(amount: number) { }
function validateEmailAddress(email: string) { }
function updateServiceStatus(id: string, status: ServiceStatus) { }

// ❌ AVOID
function taskerServices() { }  // missing verb
function currency() { }        // too vague
function check(e: string) { }  // vague + abbreviation
```

## 2. Strict Typing — NEVER use `any`

```ts
// ❌ NEVER
const data: any = fetchData()
function handle(event: any) { ... }
const items: any[] = []

// ✅ GOOD — use proper types
const data: TUser = fetchData()
function handle(event: React.ChangeEvent<HTMLInputElement>) { ... }
const items: TTask[] = []

// ✅ OK — when type is truly unknown, use `unknown` and narrow
const data: unknown = parseJSON(raw)
if (typeof data === 'string') { ... }
```

## 3. Type definitions

- **Prefix custom types** with `T` (e.g., `TUser`, `TTask`, `TService`)
- **Prefix interfaces** with `I` only when they describe a contract/service (otherwise use `type`)
- Use `type` for most definitions, `interface` when extending is needed
- Place shared types in `src/utils/types/`
- Colocate component-specific types in the component file

```ts
// ✅ GOOD
export type TTaskCardProps = {
  task: TTask
  mode: CardMode
  onDelete?: (id: string) => void
}

// ❌ AVOID
export type TaskCardProps = {  // missing T prefix
  task: any                    // using any
  mode: string                 // should use enum
}
```

## 4. Enums

- Use enums from `src/utils/enums/` — don't create loose string unions for known sets
- Use `as const` objects only for dynamic or API-driven values

```ts
// ✅ GOOD
import { CardMode } from '@/utils/enums'

// ❌ AVOID
type Mode = 'grid' | 'list' | 'owner'  // use an enum instead
```

## 5. Null/undefined handling

```ts
// ✅ GOOD — optional chaining + nullish coalescing
const name = user?.profile?.name ?? 'Unknown'
const count = data?.items?.length ?? 0

// ❌ AVOID
const name = user && user.profile && user.profile.name ? user.profile.name : 'Unknown'
```

## 6. Control Flow & Conditions

### Avoid unnecessary nested `if` conditions
Use early returns to keep the "happy path" unnested and readable.

```ts
// ✅ GOOD — early returns un-nest the happy path
function processUser(user: TUser | null) {
  if (!user) return
  if (!user.isActive) return
  
  // do work ...
}

// ❌ AVOID — unnecessary nesting
function processUser(user: TUser | null) {
  if (user) {
    if (user.isActive) {
      // do work ...
    }
  }
}
```

### Combine identical consecutive `if` statements
If multiple conditions lead to the exact same outcome (e.g. `return`), combine them into a single `if` block using the `||` operator.

```ts
// ✅ GOOD — combined conditions
if (!allowProfileFallback || isEditMode || defaultValues.cityId || userSelectedRef.current) {
  return
}

// ❌ AVOID — multiple single-line ifs for the same outcome
if (!allowProfileFallback) return
if (isEditMode) return
if (defaultValues.cityId) return
if (userSelectedRef.current) return
```

## 7. Function components

```ts
// ✅ GOOD — typed FC with explicit return
export const TaskCard: FC<TTaskCardProps> = ({ task, mode }) => { ... }

// ✅ ALSO GOOD — named function export
export function TaskCard({ task, mode }: TTaskCardProps) { ... }

// ❌ AVOID — untyped props
export const TaskCard = ({ task, mode }) => { ... }
```

## 8. Imports

- Use `@/` path alias for all imports (never relative `../../`)
- Exception: colocated files like `./style` use relative imports
- Group imports: React/Expo/external libs → `@/` imports → `./` relative
- Use `type` imports when importing only types

```ts
// ✅ GOOD
import type { TTask } from '@/utils/types'
import { useState, type FC } from 'react'

// ❌ AVOID
import { TTask } from '../../../utils/types'
```

## 9. Constants

- Use `src/constants/` or `src/localization/` for UI strings.
- Magic numbers should be extracted to named constants.

```ts
// ✅ GOOD
const PAGE_SIZE = 20
const SCROLL_THRESHOLD = 300

// ❌ AVOID
fetchData({ limit: 20, offset: page * 20 })
```
