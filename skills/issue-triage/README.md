# issue-triage

Triages incoming repository issues and external PRs using a structured state machine, domain-concept redundancy checks, `.out-of-scope/` institutional memory, and durable path-free Agent Briefs.

## When to Use
- Triaging incoming bug reports, feature requests, or external community PRs.
- Checking whether a request duplicates existing functionality or violates prior `.out-of-scope/` decisions.
- Writing durable, path-free Agent Briefs for autonomous (`ready-for-agent`) execution.

## When NOT to Use
- Drafting outgoing PR descriptions from your local git diff (use `pr-craftsman`).
- Strategic roadmap prioritization or PRD authoring (use `product-manager`).

## Installation

```bash
# Workspace-scoped
npx github:fabioferreccio/antigravity-skills install issue-triage

# Global
npx github:fabioferreccio/antigravity-skills install issue-triage --global
```

## Security Profile

| Capability | Setting |
|---|---|
| Network | `false` |
| Filesystem | `read-write` |
| Terminal | `sandboxed` |

## Limitations
- Never mutates external trackers (`gh`/`glab`) or writes `.out-of-scope/` entries without explicit user confirmation.
