# Worksheet App — AI Agents

> **Multi-agent context** — This file is the canonical project context for **Cline**, **Aider**, **OpenCode**, and other AGENTS.md-native tools. Claude Code and Cursor read it via the `CLAUDE.md` symlink.

Read CONVENTIONS.md before any GitHub or git operation.

<!-- BEGIN bigpowers:context-routing -->
## Context Routing

Load subdirectory context by file glob — see project-specific routing table (seeded by `seed-conventions`).
<!-- END bigpowers:context-routing -->

<!-- BEGIN bigpowers:learned-preferences -->
## Learned User Preferences

- (none yet — updated via `session-state`)

## Workspace Facts

- (none yet — durable facts discovered across sessions)
<!-- END bigpowers:learned-preferences -->

<!-- BEGIN bigpowers:project -->
## Project

Simple accessible React Native worksheet app for a special care-needs children center; predefined templates generate multiple printable PDF versions.
Stack: TypeScript / React Native 0.88 / React 19 / Expo SDK 58 / expo-print / expo-sharing / Jest / Node 22

## Commands

| Action | Command |
|--------|---------|
| Run | `bun start` |
| Test | `bun test` and `npm test` (both must pass) |
| Build | `bun run build` |
| Lint | `bun run lint` |
| Preflight | `bun test && npm test && bun run lint && bun run build` |
| CI | `gh pr checks` (when a PR is open) |

## Test

`bun test` and `npm test` (Jest) — suite must pass under both runners (BUG-003)

## Lint

`bun run lint`

## Build

`bun run build`

## Architecture

Worksheet templates define fields and layouts; a renderer produces worksheet HTML; expo-print converts HTML to a local PDF and expo-sharing opens the share sheet. Teacher-facing mobile UI keeps editing separate from PDF generation.

## Conventions

- Named exports only.
- Keep templates as data, not hard-coded UI branches.
- Keep PDF layout in HTML/CSS so expo-print output is predictable.
- All written planning output goes in `specs/`.
- Keep child data local; no external APIs for prototype.

## Never

- Never dismiss reproducible gate failures as pre-existing or out of scope.
- Never proceed on red Preflight or red CI — invoke quick-fix or fix-bug first.
- Never add child data, recordings, or student records to this prototype.
- Never require internet services for core worksheet generation.

## Agent Rules

- **Workflow Mandate:** Use bigpowers skills (e.g. `plan-work`, `develop-tdd`) for structured work.
- **Always Green:** Preflight and CI must be green before forward work.
- Read specs/ and CONVENTIONS.md before writing code.
- Write the minimum code that solves the stated problem.
- Run tests after every change. Show evidence before declaring done.
- All planning output goes in specs/.

## Token Economy — Minimal Footprint

1. **Check existing dependencies first.** DO inspect what your current dependencies already do before adding a package or writing your own code.
2. **Prefer mature, maintained libraries.** DO NOT rewrite a capability a maintained library provides without a documented reason.
3. **Copy validated patterns.** DO study how established products solve the same problem before inventing a new approach.
4. **Keep the simplest working implementation.** DO write the least code that satisfies the stated requirement. NEVER add preventive abstraction or unused config layers.
<!-- END bigpowers:project -->
