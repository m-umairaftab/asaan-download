---
description: PR review rules for Asaan Dealing mobile (severity first, behavior-focused findings)
---

# PR Review Workflow

Use this workflow whenever a PR review is requested.

## 1. Output format (mandatory)

- Start with findings first, then short summary.
- Order findings by severity: critical -> high -> medium -> low.
- Each finding must include exact file location and concise reasoning.
- Keep feedback actionable with a concrete fix direction.
- If no findings exist, state that explicitly and mention residual risks/testing gaps.

## 2. Review focus areas

- Correctness and edge cases (null/undefined handling, async races, stale closures).
- Type safety and API contracts.
- Performance (render churn, memoization, list virtualization).
- Security and secrets handling.
- Accessibility and RTL/i18n behavior.
- Error handling and user feedback consistency.
- Maintainability and architecture consistency.

## 3. Shared-file impact checks

- If a shared module is changed, identify all impacted consumers.
- Verify no obvious regressions at consumer sites.
- Mention impacted files in the review summary.

## 4. Validation expectations

- Confirm whether relevant checks were run for the changed scope:
  - `pnpm type-check`
  - `pnpm lint`
  - `pnpm test`
- If checks were not run, state this clearly.

## 5. Noise control

- Avoid style-only comments unless they affect behavior, safety, performance, or maintainability.
- Keep comments concise and avoid filler.
- Prioritize risks and regressions over cosmetic feedback.

## 6. Re-review expectations

- Re-check prior findings after new commits.
- Mark each as fixed, partially fixed, or unresolved.
- Scan the updated diff for newly introduced issues.
- Keep the same severity-first structure in the re-review output.
