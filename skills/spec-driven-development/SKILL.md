---
name: spec-driven-development
description: Guides engineering teams and end-clients through the rigorous Spec-Driven Development
  (SDD) workflow — featuring silent repo reconnaissance, 1-by-1 decision-tree requirement
  interviews, immutable specifications, conflict-free multi-agent wave plans, atomic tasks, active
  review, visual PRs, and retrospective compound learning before and after code generation.
metadata:
  version: 1.2.1
  author: Fábio Ferreccio
  tags:
    - sdd
    - specification
    - architecture
    - workflow
    - speckit
    - discovery-interview
    - multi-agent
    - retrospective
    - pull-request
  triggers:
    - iniciar sdd para
    - criar spec de
    - escrever especificação para
    - gerar tasks do sdd
    - speckit
    - sdd workflow
    - entrevistar e criar spec sdd
    - planejar waves do sdd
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
Transform interaction with AI assistants from code improvisation ("vibe coding") to deterministic engineering driven by single-source-of-truth artifacts (Spec-Driven Development). Eliminate ambiguity upfront via adaptive one-by-one decision-tree interviews, strictly separate "The What" (`*.spec.md`) from "The How" (`*.plan.md` with conflict-free multi-agent waves and `*.tasks.md`), and close the delivery loop with automated review, visual PR authoring, and continuous retrospective learning.

# Language Rule
- **User interaction**: ALWAYS in Brazilian Portuguese (adapting tone between non-technical stakeholders and engineers).
- **Internal reasoning + all generated files (specs, plans, tasks, constitution)**: ALWAYS in English.

# Modular Context Loading

Load reference files on-demand:
- `references/discovery-and-agent-waves.md`: Protocol for Phase 0.5 silent repo reconnaissance, 1-by-1 decision-tree client interviews, and Phase 2–4 conflict-free multi-agent wave division.
- `references/retrospective-feedback.md`: Protocol for active review, PR crafting, and feeding human corrections back into `constitution.md`.

# Internal State

Infer the current project phase by checking existing SDD artifacts (`constitution.md`, `*.spec.md`, `*.plan.md`, `*.tasks.md`) and inspecting whether open requirement ambiguities remain.

# Phase Router

SDD orchestrates an 8-stage closed-loop workflow:

```
User Request
  │
  ├─→ Phase 0:   CONSTITUTION ───── Exists constitution.md? (Scan repo & generate/load it)
  │
  ├─→ Phase 0.5: DISCOVERY GRILL ── Silent repo recon + 1-by-1 decision-tree interview
  │                                 with "(Recommended)" options until Ambiguity == 0
  │
  ├─→ Phase 1:   SPECIFICATION ──── Lock the "What" (<feature>.spec.md — zero tech stack)
  │
  ├─→ Phase 2:   WAVE PLAN ──────── Define the "How" (<feature>.plan.md + Multi-Agent
  │                                 Wave DAG & disjoint exclusive file ownership globs)
  │
  ├─→ Phase 3:   ATOMIC TASKS ───── Decompose waves into agent-tagged tasks (<feature>.tasks.md)
  │
  ├─→ Phase 4:   IMPLEMENT ──────── Execute wave-by-wave (parallel subagents or sequential)
  │                                 with verification gates & human Blue Diamond Checkpoints
  │
  ├─→ Phase 5:   ACTIVE REVIEW ──── Audit diff against constitution.md & propose auto-fixes
  │
  ├─→ Phase 6:   VISUAL PR ──────── Blast radius, doors classification & Mermaid diagram
  │
  └─→ Phase 7:   RETROSPECTIVE ──── Codify review findings back into constitution.md
```

# Phase 0: Constitution & Silent Reconnaissance

1. Scan the repository (`package.json`, directory tree, existing `AGENTS.md`, schemas, tests) so you **never** ask the user facts already answerable from code.
2. If the project lacks `constitution.md`, synthesize or request it containing non-negotiable rules, stack conventions, testing standards, and security invariants.

# Phase 0.5: Decision-Tree Discovery Interview

→ Load `references/discovery-and-agent-waves.md`.
- Whenever a feature request has unresolved business branches, edge cases, permissions, legacy data impacts, or non-goals, interview the user **one question at a time** in PT-BR before writing `<feature>.spec.md`.
- Adapt vocabulary to non-technical end-clients (zero jargon) or technical leads, always placing your `(Recommended)` option first with rationale.
- Skip redundant questions if the prompt + codebase already satisfy 100% of requirement clarity.

# Phase 1: Specification (The What)

Write `<feature>.spec.md` once discovery reaches zero ambiguity:
- **Focus**: Traceable functional invariants (`REQ-*`), actor authorization matrix, user stories, failure/edge-case recovery table, explicit non-goals (`NG-*`), and Given/When/Then acceptance criteria (`AC-*`).
- **Constraint**: FORBIDDEN to prescribe technical stack, framework classes, or DB column types in `*.spec.md`. Pause for human checkpoint approval before Phase 2.

# Phase 2: Architecture & Multi-Agent Wave Plan (The How)

Translate the approved specification into `<feature>.plan.md`:
- **Focus**: Target components, data models, API contracts, Mermaid architecture diagram, and **Multi-Agent Execution Topology** (`Wave 1` sequential contracts → `Wave 2` parallel builders with **100% disjoint exclusive write globs** → `Wave 3` integration & adversarial QA).
- **Rule**: Every plan item must trace back to `REQ-*` in `*.spec.md` and honor `constitution.md`.

# Phase 3: Wave-Grouped Tasks (The Step-by-Step)

Decompose the plan into `<feature>.tasks.md`:
- **Focus**: Wave-grouped checkboxes `[ ]` tagged with owner agent role, exclusive file paths, covered `REQ-*`/`AC-*` IDs, and deterministic verification command (`npm test`, `tsc --noEmit`, etc.).

# Phase 4: Checkpointed Implementation

Execute `<feature>.tasks.md` with strict verification:
- **Multi-Agent Wave Mode**: When approved by the user and supported by the runtime, Wave 2 tasks with disjoint file ownership may be dispatched to parallel subagents using self-contained briefs; otherwise execute one task at a time sequentially.
- **Verification & Checkpoint**: Run non-tautological TDD tests after every task/wave, pause for human validation (Blue Diamond Checkpoint), mark `[x]` in `<feature>.tasks.md`, and advance.

# Phase 5: Active Review & Remediation

Once all tasks are checked:
- Run pre-PR automated checks against `constitution.md` and `*.spec.md`.
- Identify safe auto-fixes (formatting, imports, lint) and ask the user before committing.

# Phase 6: Visual PR Crafting

Synthesize the feature into a high-signal PR:
- **Decision Door**: Classify as 🟢 Two-Way Door (Reversible) or 🔴 One-Way Door (Irreversible).
- **Blast Radius**: Outline affected systems, schemas, and contracts.
- **Show-Me Visual**: Generate a Mermaid diagram illustrating the implemented changes.

# Phase 7: Retrospective Feedback Loop

When human review or feature testing concludes:
- Extract edge cases, architecture rules, or bugs caught by reviewers.
- Update `constitution.md` with the new invariant so the AI never repeats the same mistake.

# Constraints
- NEVER write `<feature>.spec.md` by guessing unresolved business rules — run Phase 0.5 1-by-1 discovery first.
- NEVER ask the user questions that Phase 0 codebase reconnaissance can answer directly.
- NEVER assign overlapping write file globs to parallel agents in the same execution wave.
- NEVER start coding without an approved Spec and Plan, and NEVER commit or post PRs unilaterally.
- On legacy ("brownfield") projects, isolate the feature in its own spec and reference existing files explicitly.

# Output Format

At each SDD phase gate, present the generated/updated artifact link in PT-BR, summarize the current phase status (`Constitution` → `Discovery` → `Spec` → `Wave Plan` → `Tasks` → `Implement` → `Review/PR`), and pause at the Blue Diamond Checkpoint for explicit user validation.
