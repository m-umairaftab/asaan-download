---
description: Delivery hygiene, validation checks, and commit rules for Asaan Download mobile
---

# Delivery Quality and Commits

## 1. Code review hygiene

- Do not leave TODO comments without actionable context.
- If changing shared modules, check all consumers and assess regressions.
- Keep public APIs stable unless a breaking change is explicitly requested.
- Prefer small focused diffs over broad unrelated refactors.

## 2. Validation before finishing

Run relevant checks after meaningful changes:

- `pnpm type-check`
- `pnpm lint`
- `pnpm test`

If a shared component/hook/theme file changes:

- Identify all usage sites.
- Verify no obvious breakage in those consumers.
- Report impacted files in the final summary.

## 3. Commit convention

Use conventional commits:

- `feat:` new behavior
- `fix:` bug fix
- `refactor:` internal restructuring
- `style:` non-functional styling update
- `chore:` tooling/maintenance
- `docs:` documentation
- `test:` test-related changes

Commit subjects should be short, lowercase, and present tense.
