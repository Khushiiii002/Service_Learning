---
bug_id: BUG-003
status: resolved
severity: medium
priority: high
scope: test-runner
title: Tests pass under bun test but fail under npm test (jest)
---

# BUG-003 Tests pass under `bun test` but fail under `npm test` (jest)

## Problem

Actual: `bun test` → 37 pass / 0 fail. `npm test` / `bunx jest` → 2 of 11 suites fail to run (`src/App.test.tsx`, `src/pdf/__tests__/export-worksheet-pdf.test.ts`); 29 tests pass.

Expected: the project works for **both** Bun and npm users — `bun test`, `bun run test`, and `npm test` all green.

## Root Cause (diagnose-root: reproduce → isolate → hypothesize → verify)

1. **Reproduce:** `bunx jest` → both suites fail at compile with `SyntaxError: await is only valid in async functions and the top level bodies of modules` (jest-runtime ModuleExecutor).
2. **Isolate:** both files use top-level `await import(...)` after `jest.mock(...)` registration (App.test.tsx:37, export-worksheet-pdf.test.ts:15-17). Bun supports top-level await; babel-jest transpiles to CommonJS, where top-level await is invalid.
3. **Hypothesis:** the TLA dynamic import exists because Bun does not hoist `jest.mock` above static imports, so mocks must be registered before the module under test is imported. Jest does hoist `jest.mock` (babel-plugin-jest-hoist).
4. **Verify:** loading via synchronous `require` inside `beforeAll` keeps mock-before-load ordering in both runners and removes top-level await. (An intermediate `await import()` inside `beforeAll` still failed under Jest — babel-jest leaves native dynamic import untransformed, requiring `--experimental-vm-modules` — so `require` is the dual-compatible form.) Confirmed: both runners green after the change.

## Fix

- `src/App.test.tsx`, `src/pdf/__tests__/export-worksheet-pdf.test.ts`: replace top-level `await import()` with typed `let` bindings assigned via `require(...)` in `beforeAll(() => { ... })`; same replacement for the in-test dynamic imports in `App.test.tsx`.
- Add `// story: eNNsNN` traceability tags to implementing files and tests (CONVENTIONS mandate; previously absent from `src/`).

## Acceptance Criteria

- [x] `bun test` exits 0 — 37 pass
- [x] `npm test` (jest) exits 0 — 11/11 suites, 37 tests
- [x] `bun run test` (jest via Bun) exits 0 — 11/11 suites
- [x] `bun run lint` and `bun run build` exit 0
- [x] Every story e01s01–e01s04 has at least one `story:` tag in `src/` (7/4/4/6 tags respectively)

## Resolution

**Fixed:** 2026-12-05
**Root cause confirmed:** top-level `await import()` (Bun-only) instead of CJS-compatible loading after mock registration.
**Fix applied:** typed `require()` inside `beforeAll` in both affected suites; `story:` tags added across `src/` (e01s01×7, e01s02×4, e01s03×4, e01s04×6).
**Hardening added:** Preflight in `CONVENTIONS.md` and `AGENTS.md` now runs **both** `bun test` and `npm test`, so a single-runner-only suite fails the gate. Generalize sweep (defect class: TLA/dynamic import in tests): `grep "await import(" src` → 0 matches (`specs/verifications/generalize-sweep-BUG-003.json`).
**Evidence:** `bun test` 37 pass · `npm test` 11/11 suites · `bun run test` 11/11 · lint 0 · build 0 · single-run terminal verdict exit 0 (`specs/verifications/e01-verify.yaml`).

Security impact: NONE.
