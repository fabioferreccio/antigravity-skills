# scope-architect

> **Version**: 1.0.0 · **Scope**: workspace · **Author**: Fábio Ferreccio

## Overview

`scope-architect` is a 100% self-contained **Requirements Discovery, Scope Locking, and Multi-Agent Execution Planning Skill**.

It bridges the gap between an initial, high-level idea from an end-client (or tech lead) and error-free AI execution. Instead of making silent assumptions or relying on pre-configured slash commands (`/grill-me`, `/plan`) or external skills, `scope-architect` embeds the entire cognitive pipeline natively:

1. **Silent Codebase Reconnaissance** — Reads the repository first so it never wastes the user's time asking questions the code already answers.
2. **Adaptive One-by-One Decision-Tree Interview** — Interviews the client iteratively (one branch at a time, always offering a `(Recommended)` option with plain-language rationale), adapting seamlessly between business language for non-technical clients and architectural trade-offs for engineers.
3. **Zero-Ambiguity Scope Contract** — Translates client answers into deterministic invariants, explicit non-goals, and Given/When/Then acceptance criteria (`docs/plans/<slug>-scope.md`).
4. **Master Multi-Agent Execution Plan** — Compiles a full DAG of execution waves, atomic steps, self-contained agent roles and briefs, conflict-free file ownership boundaries, reversibility classification (One-Way vs. Two-Way Doors), Mermaid architecture diagrams, and verification commands (`docs/plans/<slug>-plan.md` + interactive session plan artifact).
5. **Checkpointed Autonomous Delivery** — After explicit user approval, dispatches and coordinates the planned steps/subagents with mandatory verification gates after every wave until 100% completion.

## When to Use

- Starting a new feature, module, MVP, integration, or refactoring where requirements still have open branches or hidden edge cases.
- Interacting directly with a final client, product owner, or founder to turn a rough business request into an airtight engineering specification and AI execution plan.
- Orchestrating complex tasks that require multiple specialized subagents working in parallel or staged waves without stepping on each other's files.
- Enforcing a strict **Interview → Scope Lock → Master Plan Approval → Zero-Error Execution** workflow in any AI coding assistant (Antigravity, Claude Code, etc.).

## When NOT to Use

- Trivial one-line bug fixes, typo corrections, or single-command lookups where requirements are already 100% explicit.
- Purely passive Q&A ("What does function X do?") with no intent to scope, plan, or build a task.

## Installation

### Local (workspace-scoped)

```bash
# Antigravity
npx github:fabioferreccio/antigravity-skills install scope-architect

# Claude Code
npx github:fabioferreccio/antigravity-skills install scope-architect --claude
```

### Global (available across all projects)

```bash
# Antigravity + Claude Code
npx github:fabioferreccio/antigravity-skills install scope-architect --all-clients --global
```

## Architecture & Directory Structure

```
.agents/skills/scope-architect/
├── SKILL.md                                    # Core 6-phase router & constraints
├── README.md                                   # Documentation & usage guide
├── references/
│   ├── decision-tree-interview.md              # Native one-by-one interview & persona adaptation protocol
│   ├── scope-contract-template.md              # Zero-Ambiguity Rubric & *-scope.md canonical schema
│   ├── master-plan-blueprint.md                # *-plan.md + interactive session plan artifact schema
│   └── agent-orchestration-matrix.md           # Agent division, wave DAG, file isolation & brief templates
├── graph/
│   └── decision-branches.yaml                  # Decision trees, stop heuristics & door classification
├── examples/
│   ├── end-client-saas-feature-scoping.md      # Non-technical client interview → full multi-agent plan
│   └── brownfield-microservice-orchestration.md # Technical brownfield scoping → parallel wave execution
└── tests/
    └── eval-suite.md                           # 16-case evaluation suite (10 primary + 3 misuse + 3 edge)
```

## Usage

This skill activates automatically when you ask the agent to clarify scope, interview you until no doubts remain, and build a complete multi-agent execution plan:

- *"Quero definir o escopo de um módulo de assinaturas recorrentes; me faça perguntas até não ter dúvidas e monte o plano completo com os agentes."*
- *"Use o scope-architect para alinhar tudo antes de codar essa integração com webhook de PIX."*
- *"Levantar requisitos e planejar a refatoração do checkout dividindo os steps e subagentes."*

## Examples

### Example 1: Non-Technical End-Client Feature Discovery

**User says**: *"Preciso de um painel para meus clientes pedirem reembolso no sistema. Me faça perguntas até fechar o escopo e monte o plano completo."*

**Agent does**:
1. **Phase 0**: Scans the repo silently — detects Next.js + NestJS + Prisma + Stripe integration, existing `Order` entity, and RBAC roles.
2. **Phase 1**: Detects business-oriented prompt; asks **one question at a time** in accessible PT-BR (e.g., refund window & eligibility rules → automatic vs. manual approval threshold → partial vs. full refund → customer notifications), always leading with `(Recommended)`.
3. **Phase 2**: Writes `docs/plans/customer-refund-portal-scope.md` with deterministic invariants and Given/When/Then criteria.
4. **Phase 3 & 4**: Writes `docs/plans/customer-refund-portal-plan.md` + interactive Plan Artifact dividing work into 3 waves across 4 specialized agents (`Domain & Ledger Agent`, `Stripe & API Agent`, `Portal UI Agent`, `Adversarial QA Agent`) with zero file overlap, and pauses for approval.
5. **Phase 5**: Upon approval, executes each wave, runs unit/integration/E2E verification gates, and delivers the final walkthrough.

See full detailed walkthroughs in [`examples/`](./examples/).

## Limitations

- Cannot verify external third-party credentials or undocumented external SaaS APIs without user-supplied documentation or sandbox access (`network: false` by default).
- Parallel subagent spawning depends on the host runtime supporting subagent delegation (when running in single-agent runtimes, `scope-architect` automatically degrades gracefully to sequential wave execution using the exact same isolated agent briefs and verification gates).

## Security

| Access | Level |
|---|---|
| Filesystem | `read-write` (workspace-scoped plans, specs, and approved deliverables) |
| Terminal | `sandboxed` (test runners, linters, typecheckers, non-destructive git status) |
| Network | `false` |

## Changelog

See the main [CHANGELOG.md](../../../CHANGELOG.md) for version history.

## License

[MIT](../../../LICENSE)
