# Conventions

## Conventional Commits & Semantic Versioning

All changes MUST follow Conventional Commits 1.0.0 and Semantic Versioning 2.0.0.
- Format: `<type>(<scope>): <description>` (space after colon mandatory).
- Types: `feat` (minor), `fix`/`perf` (patch), `docs`/`chore`/`style`/`refactor`/`test` (no bump).
- `BREAKING CHANGE:` or `!` triggers major.

## GitHub & Git Operations

- No direct work on `main` or `master`. Every task MUST start with a feature branch or worktree via `kickoff-branch`.
- Never push directly to `main`/`master`.
- NEVER include `Co-authored-by`, `Co-Authored-By`, or any AI attribution footer in git commits.
- All commits must appear solely authored by the human user.

## Agent Workflow Mandates

- **AGENTS MUST NEVER BYPASS THE BIGPOWERS WORKFLOW.**
- **No Direct Coding:** Never write code directly for directives like "build feature X". Route feature work through bigpowers skills (`survey-context`, `plan-work`, `develop-tdd`, `verify-work`).
- **Verification Mandate:** Every story must include runnable `verify:` commands. Verify every change with tests. Provide step-by-step UAT to user.
- **Traceability Mandate:** Every story MUST have at least one `story: eNNsNN` tag in implementing code or tests.
- **Preflight:** `bun test && npm test && bun run lint && bun run build` must be green before forward work (suite passes under both Bun and Jest/npm — BUG-003).

## Always Green & Discovered Defects

- **Always Green (Shift Left):** Preflight and CI must be green before forward work.
- **Discovered Defects (fix-or-log):** Any reproducible gate failure requires `quick-fix` or `fix-bug`.
- Banned dismissive phrases: "pre-existing", "unrelated to this session", "not introduced by my changes", "out of scope".

## specs/ — All Planning Output Goes Here

Every skill writes written output to `specs/` at root.
- `specs/state.yaml` — session & handoff.
- `specs/release-plan.yaml` — release index.
- `specs/execution-status.yaml` — story done/todo source of truth.
- `specs/product/SCOPE_LATEST.yaml`, `specs/product/VISION_LATEST.yaml`, `specs/product/GLOSSARY_LATEST.yaml` — product intent.
- `specs/epics/` — story capsules.

## Code Style & Clean Architecture

- Size limits: Functions 4–20 lines; source files under 300 lines unless listed.
- One responsibility per function/module.
- Names: specific and unique. Avoid `data`, `handler`, `Manager`, `Service`.
- Types: explicit typing mandatory — no `any`, no untyped public APIs. No magic numbers/strings.
- Errors & remediation: Throw typed errors with offending value, expected shape, and actionable remediation hint.
- Boy Scout Rule: Leave every file touched at least as clean as found. Remove dead code.
- Comments: Write WHY, not WHAT.

## Tests (F.I.R.S.T)

- Fast, Independent, Repeatable, Self-Validating, Timely. Headless single-command runs.
- Boundary conditions: test exact edges (empty, min, max, off-by-one).
- Public interfaces only: test observable behavior, never private state.
- No ignored tests without explicit ambiguity note.

## Defensive Code Categories

- Graceful degradation.
