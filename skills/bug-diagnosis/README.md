# bug-diagnosis

Phase-gated, feedback-loop-first skill for isolating and root-causing live bugs, flaky tests, and performance regressions.

## When to Use
- Investigating a runtime bug, crash, or incorrect behavior.
- Diagnosing flaky tests or race conditions.
- Tracking down performance regressions with baseline vs. current measurements.

## When NOT to Use
- Static PR/diff code reviews (use `engineering-review`).
- Exploratory QA test charters or visual audits (use `qa-exploratory-testing`).
- Database query/index tuning without an application-level reproduction (use `database-engineering`).

## Installation

```bash
# Workspace-scoped
npx github:fabioferreccio/antigravity-skills install bug-diagnosis

# Global
npx github:fabioferreccio/antigravity-skills install bug-diagnosis --global
```

## Security Profile

| Capability | Setting |
|---|---|
| Network | `false` |
| Filesystem | `read-write` |
| Terminal | `sandboxed` |

## Limitations
- Requires runnable test/CLI/harness access to build automated feedback loops; falls back to structured HITL `KEY=VALUE` scripts when manual reproduction is unavoidable.
