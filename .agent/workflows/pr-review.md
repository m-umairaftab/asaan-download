---
description: PR review rules for Asaan Download mobile (Roman Urdu summary, severity first, strict line matching)
---

# PR Review Workflow — Asaan Download

## Setup

- **Diff:** `pull_request_read` (`method: get_diff`, `get_files`)
- **Review:** `pull_request_review_write` (`method: create`) -> `add_comment_to_pending_review` -> `submit_pending`

## ⚠️ Important Rules

Check `/styling-theme-i18n-accessibility`, `/typescript-best-practices`, `/data-state-network-forms`, and `/react-native-core-architecture`. Read and internalize before reviewing.

**Language rule:**

- The `pr_XXXX_review.md` artifact (Issues Table + Details) **MUST be written in Roman Urdu** so the reviewer can read findings quickly and naturally.
- All **GitHub comments** (inline review comments + review body) **MUST be written in professional English**.
- The Re-Review summary to the user **MUST be in Roman Urdu**.

## 1. Review Checklist

**1. 🐛 Bugs:** Logic errors, wrong comparisons, truthy/falsy traps, missing null checks (`a?.b?.c`), race conditions, stale closures, missing dependency arrays.
**2. ⚡ Performance:** Expensive operations, missing `useMemo`/`useCallback`, infinite re-renders, inline JSX components, memory leaks.
**3. 💥 Breaking Changes:** Changed props, exports, types, default behaviors. Ensure existing callers won't break.
**4. 📐 Quality:** Meaningful names, single-responsibility functions (<40 lines). No `console.log`. Extract magic strings. Avoid deep nesting (use early returns).
**5. 🔁 DRY:** Extract repeated logic/JSX/styles to shared code.
**6. 🛡️ TypeScript:** No implicit/explicit `any`. Use proper shared types and discriminated unions.
**7. 🔒 Security:** NEVER allow hardcoded keys/secrets. Ensure secure storage for tokens. Safe string parsing.
**8. 🧩 Architecture:** Follow existing patterns. No circular dependencies. 
**8.1 📦 New Packages:** Is it already covered? Is it trusted? Bundle size? Security?
**9. 🎨 Styling:** Dedicated `*.styles.ts` logic. No huge inline CSS blocks. Use Theme semantic variables.
**10. 🏗️ Platform:** React Native/Expo specifics. Correct navigation handling and memory management.

---

## 2. Commenting Rules (STRICT)

- **EXACT LINE MATCHING**: The inline comment MUST be posted on the EXACT line number where the problematic code is **written/defined** in the diff — NOT on a line that merely references it or appears nearby.
  - **Mandatory verification step**: Before posting any comment, locate the specific line in the diff where the faulty code actually appears. For example, if `foo = bar && baz` is on line 212 and something else references it on line 218, the comment goes on **line 212**.
  - If you are unsure of the exact line, re-read the diff for that file before posting. Do NOT guess or approximate.
- **NO filler** ("Looks good"). Comment strictly on violations.
- **NO emojis, NO category labels** inside GitHub comments. Plain professional English.
- Format for GitHub comment:

````
**Short Title**

Explanation of problem.

Suggested fix:
```tsx
// fixed code
```
````

> [!IMPORTANT]
> Internal categories (`BUG`, `PERF`, `BREAK`, etc.) are for **INTERNAL NOTES ONLY**. NEVER include them in GitHub comments.

---

## 3. 🔄 Re-Review (After Dev Pushes Fix)

1. Fetch threads (`get_review_comments`).
2. Review Replies: If invalid, reply in thread. If valid, note internally.
3. Verify Fix: ✅ Fixed or ⚠️ New bug, Breaking changes, Performance, optimization, Quality, Dry, Styling, New packages, Architecture, Security, Typescript.
4. **Scan for New Issues**: Carefully review the updated diff to catch any NEW bugs, regressions, or code smells introduced in the latest commits.
5. Provide Roman Urdu Summary to User:

```text
🔄 Re-Review Summary — PR #XXXX
Pehle wale comments status:
✅ Fixed: X | ⚠️ Fixed but new issue: X
❌ Not fixed: X | 💬 Invalid Reply: X | 🟢 Valid Reply: X

Kya main inka feedback GitHub pe post karun?
```

**STOP HERE.** Wait for approval.

---

## 4. Process Workflow

### Step 1: Analyze

Fetch diff and files. Review against checklist internally. DO NOT POST YET.

### Step 2: Markdown Draft and Walkthrough (Required)

Present findings and bugs/issues to the user by creating an artifact named `pr_XXXX_review.md` (where XXXX is the PR number).

> [!IMPORTANT]
> The entire `pr_XXXX_review.md` artifact — Issues Table AND Details section — **MUST be written in Roman Urdu**. This is so the reviewer can read it quickly and naturally. GitHub comments are posted in English separately.

Use the following format for the artifact:

## PR #XXXX Review Summary

| #   | Category | File           | Masla (Roman Urdu)       |
| --- | -------- | -------------- | ------------------------ |
| 1   | Bug      | `file.tsx:L42` | Yahan logic ulta hai ... |

### Details

#### 1. [Category] — Mukhtasir Unwan

File: `path/to/file`
Roman Urdu mein wazahat.
**Tajaweez shuda hal:**

```tsx
// code
```

Additionally, ALWAYS create a `walkthrough.md` artifact summarizing your review and any accomplished steps.

**STOP HERE.** Wait for user confirmation before posting.

### Step 3: Post Comments

- Post line-level comments.
- Ask user in Roman Urdu: `Saare pending review mein add ho gaye. Kya main review submit karun?`
- **STOP HERE.** Wait for user confirmation.
- Submit review (`submit_pending`, `event: COMMENT`).
