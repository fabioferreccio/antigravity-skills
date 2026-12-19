# docs-architecture

Designs and audits single-home technical documentation architectures (`Quick start` / `Learn` / `Guides` / `Reference`) with acyclic learning graphs and 5 deterministic CI verification checks.

## When to Use
- Designing or reorganizing a library, CLI, API, or product documentation site.
- Eliminating duplicated facts, forward mentions, and stale code examples.
- Setting up automated CI checks for docs (compiled examples, export coverage, links, redirects).

## When NOT to Use
- Multi-session interactive personal tutoring (use `interactive-tutor`).
- Authoring Pull Request descriptions (use `pr-craftsman`).

## Installation

```bash
# Workspace-scoped
npx github:fabioferreccio/antigravity-skills install docs-architecture

# Global
npx github:fabioferreccio/antigravity-skills install docs-architecture --global
```

## Security Profile

| Capability | Setting |
|---|---|
| Network | `false` |
| Filesystem | `read-write` |
| Terminal | `sandboxed` |

## Limitations
- Never moves or deletes published documentation paths without explicit user approval and a redirect plan.
