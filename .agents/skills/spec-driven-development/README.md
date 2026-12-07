# Spec-Driven Development (SDD) Skill

> **Version**: 1.2.0 · **Scope**: workspace · **Author**: Fábio Ferreccio

This skill implements the methodological rigor of Spec-Driven Development in your workspace, enforcing zero-ambiguity discovery and strict separation between intention ("The What") and technical multi-agent execution ("The How").

Inspired by GitHub Spec Kit and compound AI engineering practices, `spec-driven-development` guides both end-clients and developers through an 8-stage closed-loop lifecycle before, during, and after AI code generation.

## Workflow Phases

0. **Constitution & Silent Recon**: Reads the repository first (never asking discoverable stack facts) and loads/establishes `constitution.md`.
0.5. **Decision-Tree Discovery Interview**: Walks unresolved business/edge-case branches **one question at a time** (adapting vocabulary to non-technical clients or engineers, always leading with `(Recommended)`) until ambiguity is zero.
1. **Specify (`<feature>.spec.md`)**: Deterministic business invariants (`REQ-*`), actors, failure modes, explicit non-goals (`NG-*`), and Given/When/Then criteria (`AC-*`) — zero tech stack leakage.
2. **Wave Plan (`<feature>.plan.md`)**: Architecture blueprint, DB/API contracts, Mermaid diagram, and **Conflict-Free Multi-Agent Wave Topology** (disjoint exclusive file write globs).
3. **Tasks (`<feature>.tasks.md`)**: Wave-grouped atomic `[ ]` tasks tagged with specialist agent role, owned files, and verification commands.
4. **Implement**: Sequential or parallel-wave execution (with graceful single-agent fallback), TDD verification gates, and Blue Diamond human checkpoints.
5. **Active Review**: Pre-PR automated audit against `constitution.md` with auto-fix suggestions.
6. **Visual PR**: Crafting a PR with Blast Radius, Decision Doors (One-Way vs. Two-Way), and Mermaid diagrams.
7. **Retrospective**: Feeding human review feedback and edge cases back into `constitution.md` for compound learning.

## Installation

```bash
# Workspace
npx github:fabioferreccio/antigravity-skills install spec-driven-development

# Global (Antigravity + Claude Code)
npx github:fabioferreccio/antigravity-skills install spec-driven-development --all-clients --global
```

## How to Use

Speak to the agent in Portuguese:

- *"iniciar sdd para o sistema de reembolso — me entreviste até fechar a spec"*
- *"criar spec de compartilhamento de fotos"*
- *"planejar waves do sdd e gerar tasks para o carrinho de compras"*
- *"speckit constitution"*

## Limitations

- Requires explicit human checkpoint validation between Spec, Wave Plan, and Implementation phases by design (prevents unaligned "vibe coding").
- Parallel subagent wave dispatch in Phase 4 requires a subagent-capable host runtime (degrades cleanly to sequential wave execution otherwise).

## Security

| Access | Level |
|---|---|
| Filesystem | `read-write` |
| Terminal | `sandboxed` |
| Network | `false` |
