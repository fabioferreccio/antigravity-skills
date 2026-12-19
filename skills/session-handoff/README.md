# session-handoff

Packages active conversations into ephemeral, timestamped, redacted handoff briefs in the OS temp directory and guides phase-boundary context hygiene.

## When to Use
- Transferring an in-progress task to a fresh agent session or another IDE/harness.
- Deciding whether to Continue, Clear, Handoff, delegate to a Subagent, or Compact at a phase boundary.

## When NOT to Use
- Authoring permanent feature specifications or plans (use `feature-specification`).
- Drafting Pull Request descriptions (use `pr-craftsman`).

## Installation

```bash
# Workspace-scoped
npx github:fabioferreccio/antigravity-skills install session-handoff

# Global
npx github:fabioferreccio/antigravity-skills install session-handoff --global
```

## Security Profile

| Capability | Setting |
|---|---|
| Network | `false` |
| Filesystem | `read-write` |
| Terminal | `sandboxed` |

## Limitations
- Handoff briefs are ephemeral snapshots; the receiving agent must re-verify live git/PR/issue state before acting.
