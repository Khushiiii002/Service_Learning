---
bug_id: BUG-001
status: resolved
severity: high
scope: preflight
title: Preflight unavailable on empty repo and broken Node runtime
---

# BUG-001 Preflight unavailable on empty repo and broken Node runtime

## Problem

Actual: `npm run test && npm run lint && npm run build` could not run. `node`/`npm` failed before reading project scripts (`libsimdjson.so.34` missing). Repo had no `package.json`, no commits, no tests, no lint/build scripts.
Expected: Preflight runs and exits 0 on default branch before kickoff.
Security impact: NONE.

## Resolution

Node runtime repaired (working `libsimdjson.so.36` available via runtime path / environment fix). Repository scaffolded with `package.json` and Preflight scripts. Preflight now green before kickoff.

## Acceptance Criteria

- [ ] Working Node/npm runtime.
- [ ] `package.json` with test/lint/build scripts.
- [ ] Preflight exits 0 on default branch.
- [ ] Kickoff can create feature branch.
