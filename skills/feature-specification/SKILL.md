---
name: feature-specification
description: >
  Clarifies ambiguous scope, authors specs and multi-agent plans, and extracts
  retrospective learnings. Do NOT use for product prioritization or PR code reviews.
compatibility: Requires workspace read access; writes spec/plan/rule files only with user approval.
metadata:
  version: "1.0.0"
  author: Fábio Ferreccio
  tags:
    - scoping
    - specification
    - sdd
    - planning
    - multi-agent
    - retrospective
  triggers:
    - clarify scope and requirements
    - write feature spec and plan
    - create multi-agent wave plan
    - run post-delivery retrospective
    - update coding standards from session
  scope: workspace
  tools:
    - filesystem
    - terminal
    - subagents
  security:
    network: false
    filesystem: read-write
    terminal: sandboxed
---

# Goal

Turn ambiguous feature requests into verified requirements, structured specifications (`*.spec.md`), conflict-free implementation plans (`*.plan.md`), and optional post-delivery retrospective improvements.

# Language

- **User interaction (interviews, summaries, approvals):** Brazilian Portuguese (PT-BR), matching the user's technical depth.
- **Internal reasoning & generated artifacts (`*.spec.md`, `*.plan.md`, briefs):** English.

# Context Loading (Load Only Matching Phase)

| Phase / Mode | Trigger | Load On Demand |
|---|---|---|
| **Scope Clarification** | Ambiguous requirements or greenfield/brownfield scoping | `graph/decision-branches.yaml`, `references/decision-tree-interview.md`, `references/scope-contract-template.md` |
| **Spec & Wave Plan** | Specification authoring, task breakdown, multi-agent waves | `references/master-plan-blueprint.md`, `references/agent-orchestration-matrix.md`, `references/discovery-and-agent-waves.md` |
| **Post-Delivery Retrospective** | Explicit request to review session/PR lessons or prune rules | `references/retrospective-feedback.md`, `references/compound-learning.md`, `references/rule-pruning.md` |

# Modes & Procedure

1. **Silent Repository Reconnaissance (Always First):** Inspect existing codebase, `AGENTS.md`, `constitution.md`, and conventions so you never ask questions already answered in the repo.
2. **Proportional Scope Clarification:** Ask only unresolved questions — 1-by-1 with `(Recommended)` defaults when genuinely ambiguous; skip heavy interviews for simple, well-defined tasks.
3. **Specification & Conflict-Free Plan:** Separate **what** (`*.spec.md` requirements & acceptance criteria) from **how** (`*.plan.md` steps, file ownership, and verification commands). Obtain explicit approval before implementing code.
4. **Post-Delivery Retrospective (Opt-In Only):** Extract root-cause learnings from commits/PRs/sessions and propose diffs for `AGENTS.md` or `coding-standards.md` — **never** write or prune rule files without explicit user confirmation.

# Contract

- **Input**: Feature goal, existing codebase, or completed session/PR context.
- **Output**: Locked scope contract, spec/plan artifacts, or proposed rule-hygiene diff.
- **Stop if**: Requirements remain contradictory or user declines write approval.
