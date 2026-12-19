# interactive-tutor

Stateful multi-session interactive tutoring workspace for structured learning and developer onboarding, built on verified primary sources, ZPD tracking, and retrieval-practice lessons.

## When to Use
- Learning a new language, framework, or complex codebase across multiple sessions.
- Building short, single-win interactive HTML lessons and printable cheat sheets.
- Tracking mastery progress and misconceptions via numbered `learning-records/`.

## When NOT to Use
- Quick one-off factual Q&A.
- Designing product or API documentation sites (use `docs-architecture`).

## Installation

```bash
# Workspace-scoped
npx github:fabioferreccio/antigravity-skills install interactive-tutor

# Global
npx github:fabioferreccio/antigravity-skills install interactive-tutor --global
```

## Security Profile

| Capability | Setting |
|---|---|
| Network | `false` |
| Filesystem | `read-write` |
| Terminal | `sandboxed` |

## Limitations
- Relies on verified local docs, codebase files, or user-provided primary sources when offline (`network: false`).
